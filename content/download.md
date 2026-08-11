---
title: Download
description: "Apache Johnzon releases: Maven coordinates, source archives, signatures and verification."
---
<!--
  Licensed to the Apache Software Foundation (ASF) under one
  or more contributor license agreements.  See the NOTICE file
  distributed with this work for additional information
  regarding copyright ownership.  The ASF licenses this file
  to you under the Apache License, Version 2.0 (the
  "License"); you may not use this file except in compliance
  with the License.  You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

  Unless required by applicable law or agreed to in writing,
  software distributed under the License is distributed on an
  "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
  KIND, either express or implied.  See the License for the
  specific language governing permissions and limitations
  under the License.
-->

All Maven artifacts are available from
[Maven Central](https://repo.maven.apache.org/maven2/org/apache/johnzon/) under the
groupId `org.apache.johnzon`.

## Verifying releases

Validate every download with the Johnzon
[KEYS](https://downloads.apache.org/johnzon/KEYS) file. Read more about
[how Apache releases are signed](https://www.apache.org/info/verification.html).

## Johnzon 2.x

Johnzon 2.x implements the JSON-P 2.1 and JSON-B 3.0 specifications, in line with the
Jakarta EE 10 platform. It is not backward compatible with Johnzon 1.x due to the
namespace change from `javax` to `jakarta`.

Binaries for your build come from
[Maven Central](https://repo.maven.apache.org/maven2/org/apache/johnzon/); release
bundles are:

- [apache-johnzon-2.2.0-bin.zip](https://www.apache.org/dyn/closer.lua/johnzon/johnzon-2.2.0/apache-johnzon-2.2.0-bin.zip)
  ([sha512](https://downloads.apache.org/johnzon/johnzon-2.2.0/apache-johnzon-2.2.0-bin.zip.sha512),
  [asc](https://downloads.apache.org/johnzon/johnzon-2.2.0/apache-johnzon-2.2.0-bin.zip.asc))
- [johnzon-2.2.0-source-release.zip](https://www.apache.org/dyn/closer.lua/johnzon/johnzon-2.2.0/johnzon-2.2.0-source-release.zip)
  ([sha512](https://downloads.apache.org/johnzon/johnzon-2.2.0/johnzon-2.2.0-source-release.zip.sha512),
  [asc](https://downloads.apache.org/johnzon/johnzon-2.2.0/johnzon-2.2.0-source-release.zip.asc))

The Jakarta APIs to pair with 2.x (scope `provided` or `compile` depending on whether
your environment already provides them):

```xml
<dependency>
    <groupId>jakarta.json</groupId>
    <artifactId>jakarta.json-api</artifactId>
    <version>2.1.3</version>
    <scope>provided</scope>
</dependency>
<dependency>
    <groupId>jakarta.json.bind</groupId>
    <artifactId>jakarta.json.bind-api</artifactId>
    <version>3.0.0</version>
    <scope>provided</scope>
</dependency>
```

## Johnzon 1.3.x

Johnzon 1.2.x and 1.3.x implement the JSON-P 1.1 and JSON-B 1.0 specifications, in line
with the Java EE 8 platform.

There was no API change in Jakarta EE 9 except the namespace switch, so Johnzon does not
implement it separately: the 1.2.x artifacts are published with a `jakarta` classifier,
produced by bytecode transformation.

- [apache-johnzon-1.3.0-bin.zip](https://www.apache.org/dyn/closer.lua/johnzon/johnzon-1.3.0/apache-johnzon-1.3.0-bin.zip)
  ([sha512](https://downloads.apache.org/johnzon/johnzon-1.3.0/apache-johnzon-1.3.0-bin.zip.sha512),
  [asc](https://downloads.apache.org/johnzon/johnzon-1.3.0/apache-johnzon-1.3.0-bin.zip.asc))
- [johnzon-1.3.0-source-release.zip](https://www.apache.org/dyn/closer.lua/johnzon/johnzon-1.3.0/johnzon-1.3.0-source-release.zip)
  ([sha512](https://downloads.apache.org/johnzon/johnzon-1.3.0/johnzon-1.3.0-source-release.zip.sha512),
  [asc](https://downloads.apache.org/johnzon/johnzon-1.3.0/johnzon-1.3.0-source-release.zip.asc))

The Java EE 8 level APIs:

```xml
<dependency>
    <groupId>org.apache.geronimo.specs</groupId>
    <artifactId>geronimo-json_1.1_spec</artifactId>
    <version>1.0</version>
</dependency>
<dependency>
    <groupId>org.apache.geronimo.specs</groupId>
    <artifactId>geronimo-jsonb_1.0_spec</artifactId>
    <version>1.2</version>
</dependency>
```

## Johnzon 1.0.x

Johnzon 1.0.x implements JSON-P 1.0 and a preliminary version of JSON-B 1.0,
corresponding to the Java EE 7 level. **This version is end-of-life.**

Older releases are available from the
[Apache archives](https://archive.apache.org/dist/johnzon/).
