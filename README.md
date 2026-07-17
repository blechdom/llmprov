# llmprov

A dependency-free browser prototype for creating, directing, and developing AI improv performers.

## Preview

Serve the directory with any static file server:

```bash
python3 -m http.server 4174
```

Then open [http://localhost:4174](http://localhost:4174).

There is no framework, package install, or build step. The prototype uses semantic HTML, CSS, and native JavaScript modules.

## Prototype workflow

1. Open the studio.
2. Choose a game and AI performer.
3. Add an optional character seed.
4. Run the simulated room check.
5. Use the director-cued live session.
6. Review the scene and approve performer-development notes.

The current dialogue, audio indicators, and evaluation data are simulated. No microphone, model, speech, or stage-control service is connected.
