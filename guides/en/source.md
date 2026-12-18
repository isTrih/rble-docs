# Sources and versions

[三氢 @istrih](https://github.com/isTrih) develops and maintains Rble, an independent project based on the Mumble open-source voice protocol and server. Development branches and deployed builds may differ.

## Compare sources

- [rble](https://github.com/isTrih/rble) contains the voice service, Rust identity and shared core, native clients and upstream reference sources.
- [rble-docker](https://github.com/isTrih/rble-docker) contains builds, Compose and isolated tests.
- [rble-docs](https://github.com/isTrih/rble-docs) holds these bilingual guides and the original Hugo sources.
- The [Mumble website](https://www.mumble.info/) and [upstream snapshot](https://github.com/isTrih/rble-docs/tree/f15a702967ba20fd6755739acee340de25c44553/hugo/content/documentation) document historical behavior.

Record both commits, image digests and migration versions before deployment. Check the running service's [OpenAPI](doc:api) for differences. Reference pages link to original paths and [licenses](doc:license).

## About location data

Optional [regional labels](doc:region) use [czdb-rs](https://github.com/isTrih/czdb-rs) and the [CZ88](https://www.cz88.net/) database. We thank the data provider. Data licensing is separate from software licensing. Obtain the applicable authorization independently. Neither this site nor the client distributes databases or query credentials.
