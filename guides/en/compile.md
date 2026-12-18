# Build Ice and generate bindings

For existing deployments, check for supported ZeroC packages on the target distribution. Historical Red Hat and CentOS commands refer to their original platforms and need review before reuse.

## Match toolchains

Record the Ice release, operating system, architecture, compiler ABI and language runtime. Prefer libraries and Slice tools from one source. If building from source, verify the release and install under a separate prefix to protect shared libraries.

## Validate the output

Generate bindings from the deployed version of `MumbleServer.ice`. Load them in an isolated process and resolve Meta and server types before connecting to a [local test endpoint](doc:endpoint). The Rble account service has no dependency on this step.
