---
headline: File upload in web apps: limits, validation, storage and image handling
seoTitle: File Upload Handling: Safe Uploads and Images — Hicaso
description: How to handle file upload safely in a web app: size limits, type checks, storage, virus scanning, image resizing and serving files.
category: web
date: 2027-12-20
keyword: file upload
---

Handle file uploads by treating every file as untrusted: limit the size, verify the real type, store files outside your app server with generated names, resize images, and serve them with safe headers. Most upload bugs, and several well-known security holes, come from skipping one of those steps.

Below is a practical path from the browser to storage and back out again.

## Why uploads are risky

An upload lets a stranger put bytes on your system. What can go wrong:

- A huge file fills your disk or memory.
- A script disguised as an image is uploaded and later executed or served as HTML.
- A file name like `../../config` tries to write outside the upload folder.
- A malicious PDF or archive harms users who open it.
- An image carries private information, such as GPS coordinates in its metadata.
- Users upload content you are legally responsible for, and you have no way to remove it.

The sections below handle each one.

## 1. Set limits at every layer

Limits protect you from accident and abuse. Set them in more than one place:

- **Browser.** Check the size and type before upload for a faster message. This is a convenience, not a defense, because anyone can bypass the browser.
- **Reverse proxy or web server.** Nginx has `client_max_body_size`, and other servers have similar settings. A request over the limit is rejected before it reaches your code.
- **Application.** Enforce a maximum size per file and per request, and a maximum number of files.
- **Per user.** Cap total storage or uploads per hour for each account.

Pick limits from real needs. A profile photo does not need to be larger than a few megabytes, while video needs a different path entirely.

## 2. Verify the file type properly

Do not trust the file name extension or the `Content-Type` header the browser sent. Both are controlled by the client.

1. Allow a short list of types you actually need, such as JPEG, PNG, WebP and PDF.
2. Check the file's real content, using its first bytes (magic numbers), with a library for your language.
3. For images, decode and re-encode them. If the image library cannot read it, reject it.
4. Choose the stored extension yourself, based on the detected type.
5. Block types that can run code in a browser or on the server, such as HTML, SVG with scripts, and executables, unless you have a specific reason and a sanitizer.

SVG deserves special care, since it is an XML format that can contain scripts. Either sanitize it or convert it to a raster image.

## 3. Never use the original file name for storage

Generate a new name, such as a random identifier, and keep the original only as display metadata after cleaning it. This prevents path traversal, overwriting of existing files and surprises from unusual characters.

Store a record in your database with: owner, generated key, original name, detected type, size, upload time and status. Your app then works with records, not paths.

## 4. Store files outside your app server

Local disk on an app server is hard to scale, back up and share between instances. Use object storage, such as an S3-compatible service from a cloud provider. Benefits include durable storage, lifecycle rules, access control and cheap serving through a CDN.

Keep the bucket private by default, and decide per file whether it is public.

### Direct uploads with presigned URLs

Rather than sending files through your server, you can have the browser upload straight to storage:

1. The client asks your API for permission to upload a file of a given type and size.
2. Your API checks the user, creates a record and returns a time-limited presigned URL for a specific key.
3. The browser uploads directly to storage.
4. The client tells your API it is done, or storage notifies your backend by event.
5. A background job verifies the file, scans it and creates resized versions before marking it ready.

This keeps large transfers off your servers. It also means validation happens after upload, so treat the file as untrusted until the job finishes, and delete anything that fails. Check your provider's documentation for options to restrict size and content type in the presigned request. For a Node.js backend, see our notes on [Node.js](/technologies/nodejs).

## 5. Scan and moderate

If users can download each other's files, scan them for malware with an antivirus engine such as ClamAV, or a cloud scanning service, before making them available. If you host public images from users, decide how you handle abuse reports and takedowns, and who reviews them.

## 6. Process and resize images

Serving a 12-megapixel phone photo as a 200-pixel avatar wastes bandwidth. Process images on the server or in a background job, not on the user's device alone.

- Resize to the sizes you display, and keep the original only if you need it.
- Convert to efficient formats such as WebP or AVIF, with JPEG fallbacks if you support older clients.
- Strip metadata (EXIF) from public images, which can include location and device details. Apply the orientation first so photos are not rotated wrongly.
- Use a library built on libvips, such as `sharp` in Node.js, or an image service, rather than writing your own.
- Cap pixel dimensions before decoding, because a small file can expand into an enormous image in memory.

A short Node example with `sharp`:

```js
import sharp from 'sharp';

await sharp(inputBuffer)
  .rotate()                     // apply EXIF orientation
  .resize({ width: 1200, withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile(outputPath);
```

The `rotate()` call with no arguments applies the EXIF orientation, and output metadata is dropped by default.

## 7. Serve files safely

How you deliver files is as important as how you receive them.

- Serve user uploads from a separate domain or storage host, so scripts in a file cannot access your app's cookies.
- Set the correct `Content-Type` yourself, and add `X-Content-Type-Options: nosniff`.
- Use `Content-Disposition: attachment` for documents that should download rather than render.
- Use signed, expiring URLs for private files, and check permissions on each request.
- Put public images behind a CDN with long cache lifetimes, and give each version a new URL when the file changes.
- In HTML, use `srcset` and `sizes` so devices fetch an appropriately sized image, and set `loading="lazy"` for images below the fold.

## 8. Handle large files and failures

For big uploads, such as video:

- Use multipart or resumable uploads, so a dropped connection does not restart the whole transfer. Many storage providers support multipart upload, and protocols such as tus are built for resumable transfers.
- Show progress and let users cancel.
- Process in the background and report status.

Clean up as well. Delete incomplete uploads on a schedule, and remove files when their owning record is deleted, so you do not keep personal data longer than your policy allows.

## A checklist

1. Size and count limits in the proxy and the app.
2. Allow-list of types, verified by content.
3. Generated file names and database records.
4. Private object storage, presigned URLs for direct upload.
5. Background validation, scanning and resizing.
6. Safe headers and a separate domain for serving.
7. Cleanup and deletion rules.

For security habits beyond uploads, read [website security basics](/blog/website-security-basics). If your storage and delivery setup needs work, our [cloud and DevOps service](/services/cloud-devops) covers it.

## Questions people ask

### Is checking the file extension enough?

No. A user can rename any file. Check the actual content and allow only the types you need.

### Should uploads go through my server or directly to storage?

Direct upload with presigned URLs is better for large files and scale, since your servers do not carry the traffic. Uploading through your server is simpler for small files and when you need to inspect everything before it is stored.

### What image format should I use on the web?

WebP and AVIF are widely supported and usually smaller than JPEG at similar quality. Check browser support for your audience, and keep a JPEG or PNG fallback where needed.

### How do I stop people uploading harmful files?

You cannot stop the attempt, but you can limit damage: allow only needed types, verify content, scan for malware, store files in private storage and serve them from a separate domain with safe headers.

If you want a team to build uploads and media handling into your product, Hicaso can help through our [web development service](/services/web-development).
