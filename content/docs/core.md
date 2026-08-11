---
title: Core (JSON-P)
short: core
weight: 10
artifact: johnzon-core
description: "The Jakarta JSON Processing (JSON-P 2.1) implementation: streaming parser, generator, tree model."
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

`johnzon-core` is the implementation of the JSON-P 2.1 specification: the streaming
`JsonParser` and `JsonGenerator`, the `JsonObject`/`JsonArray` tree model, and JSON
Pointer, Patch and Merge Patch support. Since Johnzon 2.0.x it is JSON-P compliant by
default.

You will also need the `jakarta.json-api` dependency, see [Getting started](/docs/).

## Factory configuration

### JsonGeneratorFactory

The generator factory supports the standard properties (for example pretty printing) plus
Johnzon-specific ones:

| Property | Type | Effect |
|----------|------|--------|
| `org.apache.johnzon.encoding` | String | Encoding used when converting an `OutputStream` to a `Writer`. |
| `org.apache.johnzon.buffer-strategy` | String | How char buffers are obtained. Default is a queue/pool strategy; alternatives are `THREAD_LOCAL`, `BY_INSTANCE` (per call, generally slower) and `SINGLETON` (single instance, no overflow support). |
| `org.apache.johnzon.default-char-buffer-generator` | int | Generator buffer size: work in memory and flush less often. |
| `org.apache.johnzon.boundedoutputstreamwriter` | int | Buffer size (if > 0, ±2 characters for encoding logic) when converting an `OutputStream` to a `Writer`; enables faster flushing to the underlying stream combined with the generator buffer size. |

## JSON Pointer and `/-`

The JSON Pointer specification reserves `/-` for the *add* operation, where it points
right after the last element of an array. Johnzon's default implementation extends `/-`
to *replace*, *remove* and *get* as well, where it points at the last element. That makes it easy to work with the tail of an array.

On the 1.x line, strict specification behavior could be enforced with the
`johnzon-jsonp-strict` module, which makes any use of `/-` other than *add* fail.
Since Johnzon 2.0.x that module no longer exists because `johnzon-core` is JSON-P
compliant by default.

You can also customize the behavior yourself by implementing a `JsonPointerFactory` and
giving it a higher-priority ordinal.
