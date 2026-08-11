---
title: Getting started
description: "How to add Johnzon to your project."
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

Johnzon is modular: you add only the pieces you need. Every artifact lives on Maven Central
under the groupId `org.apache.johnzon`.

- **Binding objects to JSON?** Use [`johnzon-jsonb`](/docs/jsonb/), the standard Jakarta JSON-B API. It pulls the mapper and the core parser transitively.
- **Streaming or tree parsing only?** Use [`johnzon-core`](/docs/core/), the Jakarta JSON-P implementation on its own.
- **JAX-RS services?** Add [`johnzon-jaxrs`](/docs/jaxrs/); it is the default JSON provider in Apache TomEE.

## The API jars

Johnzon implements the Jakarta APIs but does not embed them. Add the API jars with scope
`provided` when your runtime (an application server such as TomEE) already ships them, or
`compile` when it does not:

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

> The `jakarta.json-api` jar [hardcodes Parsson as its default JSON-P implementation](https://github.com/jakartaee/jsonp-api/blob/2.1.2/api/src/main/java/jakarta/json/spi/JsonProvider.java#L74-L79).
> Where standard Java service loading is not possible, this can select the wrong provider.
> Make sure Johnzon is visible on the classpath through the usual `ServiceLoader` mechanism.

## Choosing a version

| Johnzon | Namespace | Implements | Platform |
|---------|-----------|------------|----------|
| 2.x | `jakarta.*` | JSON-P 2.1, JSON-B 3.0 | Jakarta EE 10+ |
| 1.3.x / 1.2.x | `javax.*` | JSON-P 1.1, JSON-B 1.0 | Java EE 8 |

The 1.2.x artifacts are additionally published with a `jakarta` classifier, produced by
bytecode transformation, for Jakarta EE 9 environments. See [Download](/download/) for
release archives, signatures and older lines.

## API reference

The [Javadoc](/apidocs/index.html) for the current release covers all modules.
