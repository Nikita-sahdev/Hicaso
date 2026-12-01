---
headline: Speech to text in apps: on-device or cloud, accuracy, languages and privacy
seoTitle: Speech to Text in Apps: How to Add It — Hicaso
description: How to add speech to text to a mobile or web app: on-device versus cloud transcription, what affects accuracy, language support, and privacy decisions.
category: ai
date: 2028-01-12
keyword: speech to text
---

To add speech to text to an app, you capture audio from the microphone, send it to a transcription engine, and show or store the text. The engine can run on the device, using the speech recognition built into iOS or Android or a small open model, or in the cloud through a transcription API. On-device is better for privacy and offline use. Cloud is usually better for accuracy, language coverage and long recordings.

The right choice depends on your audio, your languages, your privacy obligations and whether results are needed live or after the fact. Each of these is covered below.

## Decide what kind of transcription you need

Three different products hide behind the same phrase:

- **Dictation.** A user speaks a short phrase and the text appears in a field. Latency matters most, and the text is often corrected immediately.
- **Live captions or voice commands.** Text appears while the person is still talking, so the engine must stream partial results.
- **Batch transcription.** A recording, such as a meeting, call or interview, is uploaded and transcribed afterward. Accuracy, speaker labels and timestamps matter more than speed.

Streaming and batch use different APIs even at the same vendor, so settle this before choosing a provider.

## On-device versus cloud

### On-device

Both major platforms ship speech recognition. On iOS, Apple's Speech framework can recognize audio and, for supported languages, can be set to do so on the device. On Android, the platform provides a `SpeechRecognizer` API, and recent versions offer on-device recognition for supported languages. Open-source models such as the Whisper family can also be bundled or run on a phone or laptop in smaller sizes. Check Apple's and Android's current documentation for language and device support, since it changes between OS releases.

Advantages:

- Audio never leaves the device, which simplifies privacy review.
- Works without a network connection.
- No per-minute fee.
- Low delay for short phrases.

Drawbacks:

- Accuracy varies by device and model size, and is often lower on accents, noise and specialist vocabulary.
- Fewer languages and no custom vocabulary on some platforms.
- Larger models increase app size, battery drain and heat.
- Extra features such as speaker labels are rarely included.

### Cloud

Cloud transcription services, from the major cloud providers and from specialist speech vendors, accept streaming or uploaded audio and return text.

Advantages:

- Generally stronger accuracy and wider language coverage.
- Features such as speaker labels, timestamps, punctuation, custom vocabularies and automatic language detection.
- Handles long recordings without draining the device.

Drawbacks:

- Audio is sent to a third party, so you need to review their data-handling terms.
- Needs a network connection, and mobile networks add delay and failures.
- Billed by audio duration, so cost scales with usage. Check the provider's pricing page for current rates.

### A hybrid approach

Many apps combine the two: on-device recognition for instant dictation and offline mode, and cloud transcription for finished recordings that need the best quality. You can also let the user choose, or switch automatically based on connectivity and language.

## What affects accuracy

Accuracy is mostly about the audio, not the code. Things that help:

- **Close, clear microphone input.** A phone held at arm's length in a noisy room performs worse than a headset.
- **Sensible capture settings.** Use the sample rate and format your engine expects and avoid compressing audio more than needed. Voice-processing options such as echo cancellation and noise suppression help for calls but can distort audio for some engines, so test both.
- **Correct language and region.** Set the language explicitly when you know it. Automatic detection can fail on short clips.
- **Custom vocabulary.** Provide product names, medical terms or people's names where the service supports it.
- **Speaker handling.** Overlapping speech and several speakers are hard. Use separate channels for each speaker when you can, such as the two sides of a phone call.
- **Domain fit.** A general model may struggle with legal, medical or technical speech. Test with real samples.

Always measure on your own recordings. Vendor claims come from their own test sets, which may not resemble your users. The standard measure is word error rate, which counts the words that were inserted, deleted or substituted compared with a human-made transcript. Build a small set of recordings with correct transcripts and run every candidate engine through it, as with any AI feature. See [how to test AI features](/blog/how-to-test-ai-features).

## Languages, accents and code-switching

Check three things for every language you need: whether it is supported, how well it handles regional accents, and whether punctuation and formatting are available. Quality can differ widely between a language with plenty of training data and one with little.

Mixed-language speech is a special case. In many regions people switch between languages within a sentence, for example mixing English with Hindi or Spanish. Some engines handle this and many do not, so test it if your users speak that way.

Also consider the output: right-to-left scripts, number and date formatting, and names written in another script all need interface care.

## Privacy and compliance

Voice is personal data, and it can reveal identity, health and location. Before you ship:

- **Ask clearly for microphone permission** with an honest explanation. Both iOS and Android require a declared permission and a user prompt.
- **Tell users when you are recording**, and when audio leaves the device.
- **Decide what you store.** Do you keep the audio, the text or neither? Keep as little as you need, for as short a time as you can.
- **Read the provider's terms** on retention and on whether your audio can be used to train their models. Many offer settings to opt out.
- **Consider regional rules** such as data protection laws and consent rules for recording calls, which differ by country and sometimes by state.
- **Mask sensitive content** where needed, such as card numbers read aloud.

For healthcare or finance, involve compliance owners early. Our overview of [AI in healthcare apps](/blog/ai-in-healthcare-apps) touches on the extra rules that apply there.

## Building it: the main steps

1. **Pick the mode:** dictation, streaming or batch.
2. **Prototype with the platform's built-in recognizer** to learn how far it gets with your users' speech.
3. **Compare with one or two cloud services** on your test recordings.
4. **Handle the edges of the interface:** show that the app is listening, display partial results, allow correction, and make stopping obvious. Handle permission denial, no network, an interrupted audio session (a phone call arriving) and background behavior.
5. **Add post-processing when needed.** A language model can clean up punctuation, remove filler words or summarize the transcript. Keep the raw transcript too, because models can alter meaning.
6. **Plan the data flow** for storage, search and deletion.

Cross-platform frameworks reach the same engines through plugins. If you build with [Flutter](/technologies/flutter) or [React Native](/technologies/react-native), check how well-maintained the speech plugin is for each OS version you support, and be ready to write a small amount of native code. Our [mobile app development service](/services/mobile-app-development) covers this kind of integration.

## Questions people ask

### Is on-device speech recognition accurate enough?

For short phrases in widely supported languages, often yes. For noisy audio, accents, long recordings or specialist vocabulary, a cloud service usually does better. Test both on your own recordings.

### How much does speech to text cost?

Cloud services typically charge by audio duration, and on-device recognition has no per-minute fee. Because rates change, check each provider's pricing page and multiply your expected audio minutes by their rate for an estimate.

### Can I transcribe in real time?

Yes. Platform recognizers and cloud streaming APIs return partial results while the person is still speaking. Expect partial text to change as more audio arrives.

### Do I need the user's permission?

Yes. Both iOS and Android require microphone permission, and you should also tell users clearly if audio is sent to a server. Recording laws may require additional consent for calls.

If you want a team to add voice features to your app, see [our mobile app development service](/services/mobile-app-development), and Hicaso can help you pick the right approach.
