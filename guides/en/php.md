# Upstream PHP bindings

Historical panels may depend on a PHP Ice extension, runtime libraries and generated interfaces. Loading behavior varies between Ice versions.

## Match interface files

Identify the PHP major version, loaded extensions, Ice release and Slice origin. Type loading differs between older 3.3 and later 3.4 releases. Review [setup](doc:php-setup) for that environment and avoid mixing generated artifacts.

## Constrain web access

Expose only explicitly selected operations. Check the operator, server and input on every request. Never accept arbitrary Ice proxy strings from browsers. New deployments can use the authorized [console](doc:console).
