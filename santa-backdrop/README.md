# Claude Santa theme

A theme for the Claude desktop and mobile apps. It puts a slightly darkened Christmas living-room picture (a tree with lights, a fireplace and a girl in a Santa outfit) behind every chat. It changes only the background: the app keeps its own colors. The picture is drawn as vector shapes traced from a video frame, because the app's backgrounds can't show photos.

## Install

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace**, and enter `Bigcuherd/my-react-app`. Then **Add plugin** and pick `santa-backdrop`.

At the prompt of a terminal session:

```
/plugin install santa-backdrop --marketplace Bigcuherd/my-react-app
```

Answer `y` to add the marketplace, then pick the user scope so it applies to every session.

From a shell:

```bash
claude plugin install santa-backdrop --marketplace Bigcuherd/my-react-app
```

It applies to each chat started after it is installed.
