---
title: Extras
short: extras
weight: 60
description: "JSON Schema validation, JSON Logic, JSON-B extensions and OSGi integration."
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

Beyond the main modules, Johnzon ships a set of smaller, focused artifacts.

## JSON Schema

```xml
<dependency>
  <groupId>org.apache.johnzon</groupId>
  <artifactId>johnzon-jsonschema</artifactId>
  <version>${johnzon.version}</version>
</dependency>
```

Validates an instance against a [JSON Schema](https://json-schema.org/):

```java
// long live instances (@ApplicationScoped/@Singleton)
JsonObject schema = getJsonSchema();
JsonSchemaValidatorFactory factory = new JsonSchemaValidatorFactory();
JsonSchemaValidator validator = factory.newInstance(schema);

// runtime starts here
JsonObject objectToValidate = getObject();
ValidationResult result = validator.apply(objectToValidate);
// result.isSuccess(), result.getErrors(), ...

// end of runtime
validator.close();
factory.close();
```

Known limitations (contributions welcome): no references in the schema; no
`dependencies`, `propertyNames`, `if`/`then`/`else`, `allOf`/`anyOf`/`oneOf`/`not`, or
`format` validations.

## JSON Logic

```xml
<dependency>
  <groupId>org.apache.johnzon</groupId>
  <artifactId>johnzon-jsonlogic</artifactId>
  <version>${johnzon.version}</version>
</dependency>
<dependency> <!-- requires an implementation of JSON-P -->
  <groupId>org.apache.johnzon</groupId>
  <artifactId>johnzon-core</artifactId>
  <version>${johnzon.version}</version>
</dependency>
```

Executes any [JSON Logic](https://jsonlogic.com/) expression:

```java
final JohnzonJsonLogic jsonLogic = new JohnzonJsonLogic();
final JsonValue result = jsonLogic.apply(
        builderFactory.createObjectBuilder()
                .add("merge", builderFactory.createArrayBuilder()
                        .add(builderFactory.createArrayBuilder()
                                .add(1)
                                .add(2))
                        .add(3)
                        .add("4"))
                .build(),
        JsonValue.EMPTY_JSON_ARRAY);
```

All default operators are supported except `log`, so you can pick the logger
implementation and name you want. Registering a custom operator:

```java
final JohnzonJsonLogic jsonLogic = new JohnzonJsonLogic();
jsonLogic.registerOperator(
  "log",
  (logic, config, args) -> log.info(String.valueOf(logic.apply(config, args))));
```

The standard operator set is enriched with the JSON-P `jsonpatch`, JSON merge diff and
JSON merge patch operators.

## JSON-B Extras

```xml
<dependency>
  <groupId>org.apache.johnzon</groupId>
  <artifactId>johnzon-jsonb-extras</artifactId>
  <version>${johnzon.version}</version>
</dependency>
```

Extensions to [JSON-B](/docs/jsonb/). The polymorphism extension predates the standard
one. **Use JSON-B 3 polymorphism instead** unless you depend on the JSON format this
extension generates.

For deserialization, list the potential children on the root class:

```java
@Polymorphic.JsonChildren({
        Child1.class,
        Child2.class
})
public abstract class Root {
    public String name;
}
```

Bind an id on each child (without one, the simple name is used):

```java
@Polymorphic.JsonId("first")
public class Child1 extends Root {
    public String type;
}
```

Then bind the serializer/deserializer on fields using the polymorphic type:

```java
public class Wrapper {
    @JsonbTypeSerializer(Polymorphic.Serializer.class)
    @JsonbTypeDeserializer(Polymorphic.DeSerializer.class)
    public Root root;

    @JsonbTypeSerializer(Polymorphic.Serializer.class)
    @JsonbTypeDeserializer(Polymorphic.DeSerializer.class)
    public List<Root> roots;
}
```

The polymorphic serializer/deserializer must be bound through annotations, not through
`JsonbConfig.withSerializers`/`withDeserializers`.

## OSGi JAX-RS Whiteboard

Johnzon artifacts are OSGi bundles to begin with. `johnzon-osgi` adds integration with
the [OSGi JAX-RS Whiteboard](https://osgi.org/specification/osgi.cmpn/7.0.0/service.jaxrs.html)
and [OSGi CDI Integration](https://osgi.org/specification/osgi.enterprise/7.0.0/service.cdi.html)
specifications: `MessageBodyWriter`/`MessageBodyReader` extensions for
`application/json` (by default) to whiteboard JAX-RS applications.

Configuration goes through Configuration Admin with the pid
`org.apache.johnzon.jaxrs.jsonb`:

| Property | Synopsis | Type | Default |
|----------|----------|------|---------|
| `ignores` | Fully qualified class names to ignore | String[] | empty |
| `osgi.jaxrs.application.select` | Filter matching the extension to whiteboard applications | String | `(!(johnzon.jsonb=false))`, which binds to all applications unless the application is configured with `johnzon.jsonb=false` |
| `osgi.jaxrs.media.type` | Media types handled | String[] | `application/json` |
| `throw.no.content.exception.on.empty.streams` | | boolean | `false` |
| `fail.on.unknown.properties` | | boolean | `false` |
| `use.js.range` | | boolean | `false` |
| `other.properties` | | String | empty |
| `ijson` | | boolean | `false` |
| `encoding` | | String | empty |
| `binary.datastrategy` | | String | empty |
| `property.naming.strategy` | | String | empty |
| `property.order.strategy` | | String | empty |
| `null.values` | | boolean | `false` |
| `pretty` | | boolean | `false` |
| `fail.on.missing.creator.values` | | boolean | `false` |
| `polymorphic.serialization.predicate` | | String | empty |
| `polymorphic.deserialization.predicate` | | String | empty |
| `polymorphic.discriminator` | | String | empty |

Since JSON-B integrates with CDI for caching, the module also provides a
`jakarta.enterprise.inject.spi.Extension` service with the service property
`osgi.cdi.extension` = `JavaJSONB` for the OSGi CDI Integration specification.

Apache Aries CDI (the OSGi CDI Integration reference implementation) supports implicit
extensions, meaning extensions a CDI bundle does not have to require explicitly. The Johnzon
JSON-B CDI extension is such an extension (`aries.cdi.extension.mode=implicit`), so when
running in Aries CDI it does not need to be required.
