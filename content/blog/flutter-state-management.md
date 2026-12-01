---
headline: Flutter state management: setState, Provider, Riverpod, Bloc and how to choose
seoTitle: Flutter State Management Options Compared — Hicaso
description: Compare setState, InheritedWidget, Provider, Riverpod, Bloc and others, and choose a Flutter state management approach that fits your app size.
category: mobile
date: 2027-03-22
keyword: flutter state management
---

For Flutter state management, use `setState` for state that lives inside one widget, and pick one shared approach for everything else. Provider and Riverpod suit most small and mid-size apps, Bloc suits teams that want strict, event-driven structure, and simpler tools like `ValueNotifier` cover small cases. The right choice depends less on features than on your team size, how long the app will live and how consistent you can stay.

This guide explains what state is, what each option does, and how to decide.

## What state means in Flutter

State is any data that can change while the app runs and affects what is on screen: a counter, a text field's contents, a logged-in user, a shopping cart, a list loaded from an API.

Flutter's documentation separates two kinds:

- **Ephemeral state** (also called local or UI state) belongs to one widget. A selected tab, an animation's progress and the current page of a `PageView` are examples. Nobody else needs to know about it.
- **App state** is shared across many screens or must survive when a screen closes. The current user, cart contents, theme setting and cached data fall here.

A common mistake is using one heavy tool for both. Use the lightest tool that works for each kind.

## The options

### setState

`setState` is built into every `StatefulWidget`. You change a field inside a `setState` call, and Flutter rebuilds that widget.

```dart
class CounterState extends State<Counter> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return TextButton(
      onPressed: () => setState(() => _count++),
      child: Text('Count: $_count'),
    );
  }
}
```

**Use it for** ephemeral state: toggles, form field focus, small animations. **Avoid it for** state shared between distant widgets, because you end up passing values and callbacks down many levels, which is often called prop drilling. It also rebuilds the whole widget it belongs to, so keep stateful widgets small.

### ValueNotifier and ChangeNotifier

Flutter ships two lightweight observable types. `ValueNotifier<T>` holds one value and notifies listeners when it changes. `ChangeNotifier` is a class you extend, call `notifyListeners()` on after a change, and listen to with `ListenableBuilder` or `ValueListenableBuilder`.

These work without any package. They are a good fit for small apps, or for state that crosses a few widgets. The limit is that you must deliver the notifier to widgets yourself, using constructor parameters or `InheritedWidget`, which is where the next options help.

### InheritedWidget

`InheritedWidget` is the framework's mechanism for making data available to every widget below a point in the tree. Most state management packages build on it. You rarely write one by hand because of the boilerplate, but it is worth understanding, since `Theme.of(context)` and `MediaQuery.of(context)` work this way.

### Provider

Provider is a package that wraps `InheritedWidget` and makes it practical. You place a provider high in the widget tree, then read or watch the value from any widget below.

```dart
ChangeNotifierProvider(
  create: (_) => CartModel(),
  child: const MyApp(),
)

// in a widget
final cart = context.watch<CartModel>();
```

**Strengths.** Small to learn, close to Flutter's own concepts, widely used, and it has long been recommended in Flutter's own documentation for simple app state. **Weaknesses.** It depends on `BuildContext`, so reading state outside the widget tree is awkward, and it can fail at runtime if you ask for a provider that is not above you in the tree. Combining dependent providers takes care.

### Riverpod

Riverpod was written by the author of Provider to address those weaknesses. Providers are declared as global, immutable definitions, and they do not depend on the widget tree for lookup. This allows compile-time safety, easy testing through overrides, and state access from anywhere.

**Strengths.** Strong support for async data, such as `FutureProvider` and `AsyncValue`, which models loading, data and error states in one type. Easy to compose providers that depend on each other. Good testability. Optional code generation reduces boilerplate. **Weaknesses.** More concepts to learn than Provider, and the API has changed between major versions, so follow the current documentation rather than older tutorials.

### Bloc and Cubit

Bloc comes from the `flutter_bloc` and `bloc` packages. A `Cubit` exposes methods that emit new states. A `Bloc` is stricter: it receives events and maps them to states. Widgets build from state with `BlocBuilder` or react to it with `BlocListener`.

**Strengths.** A clear separation between interface and logic, a predictable one-way flow, and a structure that scales across larger teams because everyone writes code the same way. Events and states are easy to log and test. **Weaknesses.** More files and boilerplate for simple features, and a learning curve for developers new to the pattern.

### GetX, MobX, Redux and others

Other approaches exist. GetX bundles state, routing and dependency injection, but its all-in-one design and maintenance history lead many teams to prefer separated tools, so evaluate it carefully. MobX offers observable state with code generation. Redux ports the single-store model from web development. Newer options appear regularly, such as `signals`, which brings the signals pattern to Dart.

Any of these can work. The test is whether the package is actively maintained, well documented and understood by the developers you can hire.

## Comparing them

| Option | Best for | Boilerplate | Learning curve |
|---|---|---|---|
| `setState` | State inside one widget | None | Low |
| `ValueNotifier` / `ChangeNotifier` | Small shared state without packages | Low | Low |
| Provider | Small to mid-size apps | Low | Low |
| Riverpod | Mid to large apps, lots of async data | Medium | Medium |
| Bloc / Cubit | Larger teams wanting strict structure | Higher | Medium |

## How to choose for your app size

### A prototype or very small app

Use `setState` and a few `ChangeNotifier` classes. Do not add a package until a real pain point appears. Many first versions never need more.

### A typical product app with a handful of features

Pick Provider or Riverpod. If your app loads a lot of data from APIs, with loading and error states on most screens, Riverpod's async support removes a lot of repeated code. If your team is new to Flutter and the app is simple, Provider is easier to teach.

### A larger app with several developers

Choose a structured approach and enforce it. Bloc or Cubit is a common pick because its conventions make code reviews easier. Riverpod used with clear rules works as well. What matters more than which one: every feature uses the same pattern.

### An app that must last for years

Weigh maintenance. Check how active the package is, how its maintainers handle breaking changes, and how large its community is. Keep your business logic in plain Dart classes, such as repositories and services, that do not import the state package. That way, replacing the state layer later is a limited change instead of a rewrite.

## Habits that matter more than the package

1. **Keep state close to where it is used.** Lift it up only when two widgets need it.
2. **Keep logic out of widgets.** Widgets describe the interface. Put rules, calculations and API calls in separate classes you can test without the framework.
3. **Model loading, success and error explicitly.** A single type that carries all three avoids screens that hang in a loading state or silently show nothing.
4. **Make state immutable where you can.** Replace objects instead of mutating them, so changes are easy to detect and debug.
5. **Rebuild narrowly.** Wrap only the part of the screen that depends on a value, using selectors or smaller widgets, so a counter change does not rebuild a whole page.
6. **Test the logic.** State classes without widgets are quick to unit test.

## Mistakes teams make

- **Mixing several approaches with no reason.** A codebase with `setState`, Provider, Bloc and GetX in different features is hard to onboard into. Choose one for shared state.
- **Putting everything in one global object.** A single giant state class couples unrelated screens.
- **Storing derived data.** Compute values such as totals from the source data instead of storing both.
- **Ignoring disposal.** Streams, controllers and notifiers you create must be disposed, or you leak memory.
- **Choosing by popularity alone.** A pattern your team understands beats a fashionable one nobody knows.

If you are still deciding whether Flutter fits your project, read [when to choose Flutter](/blog/when-to-choose-flutter) first.

## Questions people ask

### Which state management is best for Flutter?

No single option wins everywhere. For small and mid-size apps, Provider or Riverpod is a common choice. For larger teams that want strict conventions, Bloc is common. Use `setState` for local widget state in all of them.

### Is Provider still recommended?

Provider remains maintained and works well for simple app state. For new apps with substantial async data, many teams choose Riverpod, written by the same author. Check Flutter's current state management documentation for the up-to-date guidance.

### Do I need a state management package at all?

Not always. Flutter's built-in `setState`, `ValueNotifier`, `ChangeNotifier` and `InheritedWidget` can cover small apps. Add a package when sharing state across many screens becomes hard to follow.

### Can I switch state management later?

Yes, but the cost depends on how your code is organized. If the business logic is in plain Dart classes and widgets only read from state, you can swap the layer feature by feature. If logic is tangled into widgets, it becomes a rewrite.

If you want a team to design the architecture of a Flutter app with you, see [our Flutter development page](/technologies/flutter) and talk to Hicaso about your project.
