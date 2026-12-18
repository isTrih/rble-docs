# Standalone Ubuntu service

For the voice process alone, manage it with systemd. Use [managed setup](doc:managed) for the accounts service. The standard build is tested on Ubuntu 24.04 LTS x86-64 with Qt 5, OpenSSL, Protobuf and SQLite.

## Compile and test

```sh
sudo apt-get update
sudo apt-get install -y git ca-certificates
git clone --recurse-submodules https://github.com/isTrih/rble.git
cd rble
sudo apt-get install -y --no-install-recommends $(cat ops/build-packages.txt)
bash ops/build.sh
build/rble-server --version
```

The script runs two parallel jobs by default and executes CTest. On a small machine, use `JOBS=1 bash ops/build.sh` or prepare an [offline image](doc:offline) elsewhere. A source ZIP omits the four pinned submodules.

## Install the service

```sh
sudo bash ops/install.sh
sudoedit /etc/rble/rble.ini
sudo systemctl enable --now rble
sudo systemctl is-active rble
```

The installer creates a dedicated account, configuration and state directories, and a unit file. It preserves existing INI files. The loopback sample has no guest password. Set `serverpassword` before opening remote access. The service account needs read access to configuration and certificates and write access to `/var/lib/rble`.

## Check the installation

```sh
systemctl show rble -p User -p MainPID -p NRestarts
sudo ss -lntup 'sport = :64738'
sudo -u rble test -s /var/lib/rble/rble.sqlite
```

Look for both TCP and UDP listeners. The `-fg` option keeps the process under systemd supervision. Fresh databases disable SuperUser password login. Review the [standalone identity rules](doc:identity) before enabling privileged access.

## Upgrade

Back up the instance and confirm it is idle. Build and test a new checkout, run `sudo bash ops/install.sh` again and review configuration differences. Use `sudo systemctl restart rble` during a maintenance window. For supported settings, use [live reload](doc:reload).
