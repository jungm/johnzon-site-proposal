#!/usr/bin/env bash
# Licensed to the Apache Software Foundation (ASF) under one
# or more contributor license agreements.  See the NOTICE file
# distributed with this work for additional information
# regarding copyright ownership.  The ASF licenses this file
# to you under the Apache License, Version 2.0 (the
# "License"); you may not use this file except in compliance
# with the License.  You may obtain a copy of the License at
#
#   http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing,
# software distributed under the License is distributed on an
# "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
# KIND, either express or implied.  See the License for the
# specific language governing permissions and limitations
# under the License.
# Builds the aggregated Javadoc for the release version configured in hugo.toml
# and places it in static/apidocs/, where Hugo publishes it as /apidocs/.
set -euo pipefail

cd "$(dirname "$0")"

VERSION=$(sed -n 's/^[[:space:]]*version[[:space:]]*=[[:space:]]*"\([^"]*\)".*/\1/p' hugo.toml | head -1)
if [ -z "$VERSION" ]; then
  echo "error: could not read params.version from hugo.toml" >&2
  exit 1
fi

TAG="v${VERSION}"
WORKDIR=$(mktemp -d "${TMPDIR:-/tmp}/johnzon-apidocs.XXXXXX")
trap 'rm -rf "$WORKDIR"' EXIT

echo "Building apidocs for Johnzon ${VERSION} (tag ${TAG})"

git clone --quiet --depth 1 --branch "$TAG" https://github.com/apache/johnzon.git "$WORKDIR/johnzon"

(
  cd "$WORKDIR/johnzon"
  mvn --quiet --batch-mode -DskipTests -Dmaven.javadoc.failOnError=false \
      clean compile javadoc:aggregate
)

# The javadoc plugin writes to target/site/apidocs (older) or target/reports/apidocs (newer).
SRC=""
for candidate in "$WORKDIR/johnzon/target/site/apidocs" "$WORKDIR/johnzon/target/reports/apidocs"; do
  if [ -f "$candidate/index.html" ]; then
    SRC="$candidate"
    break
  fi
done
if [ -z "$SRC" ]; then
  echo "error: no apidocs found under target/site or target/reports" >&2
  exit 1
fi

rm -rf static/apidocs
mkdir -p static
cp -r "$SRC" static/apidocs

echo "Done: static/apidocs ($(du -sh static/apidocs | cut -f1))"
