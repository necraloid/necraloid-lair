# Necraloid's lair website

Hi, this is the source code for my [personal website](https://necralo.id). It is built using [Astro](https://astro.build/) and [Keystatic](https://keystatic.dev/).
I have created some custom libraries and hacks so the website runs in the compiled version instead of the resource-intensive `dev`.
## Quickstart
First, clone the repo.
```sh
git clone https://github.com/necraloid/necraloid-lair
cd necraloid-lair
```
### Podman / Docker
I've tested this in a Podman environment, but it should work nicely with Docker too.
#### Prepare the posts volume so these persist across container restarts.

```shell
# Use absolute paths
mkdir -p /path/to/posts/content/{images,md}
```
#### Build
```shell
podman build --tag anything:latest --file Containerfile
```
#### Run
```shell
podman run --name anything --volume "/path/to/posts:/app/posts" --publish-port 4334:4334 anything:latest
```
#### Connect
[http://localhost:4334](http://localhost:4334)

If you get HTTP 500 upon entering the site, make sure you have mounted the volume correctly and it has the structure mentioned in the first step.

---
### Bun
#### Install dependencies:

```bash
bun install
```

#### Build:

```bash
bun run build
```

#### Run: 

```bash
bun run preview
```

To run the built standalone server directly with Bun:

```bash
bun run start
```

This binds to all network interfaces. For a local-only launch, use
`HOST=127.0.0.1 bun dist/server/entry.mjs`.

#### Enjoy: 
[http://localhost:4321](http://localhost:4321)

> [!WARNING]
> ### Admin UI:
> Make sure that wherever you're deploying the website blocks this route as
> it is used for the admin panel and keystatic doesn't have any authentication as of the last commit to this README
>
> **[http://localhost:4321/keystatic](http://localhost:4321/keystatic)**

