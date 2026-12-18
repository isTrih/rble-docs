# Positional audio concepts

Upstream positional audio uses the relative positions of speaker and listener in a shared virtual space to set direction and level. Ordinary speech works independently. Rble prioritizes clear, stable team voice in its first release.

## Position and context

The avatar represents a source and the camera represents the listener. Forward and up vectors define orientation. Context distinguishes game, server or team. Fall back to regular speech on invalid positions or mismatched contexts. Minimize identity disclosure.

## Evaluate the effect

Create left, right, front, rear and distance cases with [manual positioning](doc:manual). Check the [historical compatibility list](doc:games). Avoid attenuation that hides important calls. See [coordinate interfaces](doc:position) for development.
