---
title: "Binary and Texture Files with Python"
date: "2026-12-18"
excerpt: "What binary files are, how to read them with the struct module, and two texture formats as use cases: TGA and RenderWare TXD."
tags: ["python", "binary", "textures"]
author: "ja0n"
---

This post is the written version of my talk on reading binary files with Python.

## Binary files vs. text files

| Text file | Binary file |
| --- | --- |
| Stores information as ASCII or Unicode characters | Stores data the same way it is held in memory |
| Each line ends with a special end-of-line (EOL) character | Has no delimiter for new lines |
| Stores only plain text | Stores different kinds of data: audio, images, text and so on |
| Can be read directly | Cannot be read directly |
| Sequential access | Random access |

## How is data stored in memory?

As bits, grouped into bytes (also called octets). One byte is 8 bits:

```text
1 0 1 1 0 1 0 1
```

What does that imply? The bytes only mean something once you know the layout. Take a color. A 32-bit ARGB value is four 8-bit channels side by side:

```text
| Alpha (8 bits) | Red (8 bits) | Green (8 bits) | Blue (8 bits) |
```

Half-transparent red, `RGBA(255, 0, 0, 0.5)`, can be written as `#ff000080`. That is the same four channels in RGBA order.

## Python <3 low level: the `struct` module

The standard library has [`struct`](https://docs.python.org/3/library/struct.html), described as "interpret bytes as packed binary data". It converts between Python values and C structs represented as Python `bytes` objects.

### Structs in C

A C struct lays its members out one after another in memory:

```c
struct myStruct
{
    int var1;
    char var2[8];
    float var3;
} struct_var;
```

```text
|   var1 (4 bytes)   |        var2 (8 bytes)        |   var3 (4 bytes)   |
```

### Unpacking one in Python

Say the bytes we have came from this struct:

```c
struct Person
{
    char name[10];
    unsigned short age;
    unsigned short height;
};
```

We can read it back with a single call:

```python
from struct import unpack

data = b'Dremond   \x19\x00\xaa\x00'
name, age, height = unpack('<10sHH', data)

print(name, age, height)  # b'Dremond   ' 25 170
```

In `'<10sHH'`, `<` means little-endian with no padding, `10s` is a 10-byte string and each `H` is an unsigned 16-bit integer. Note that `name` comes back as `bytes`, padding included.

### Functions

```python
struct.pack(format, v1, v2, ...)
struct.pack_into(format, buffer, offset, v1, v2, ...)
struct.unpack(format, buffer)
struct.unpack_from(format, /, buffer, offset=0)
struct.iter_unpack(format, buffer)
struct.calcsize(format)
```

### Format notation

| Format | C type | Python type | Standard size |
| --- | --- | --- | --- |
| `x` | pad byte | no value | |
| `c` | `char` | bytes of length 1 | 1 |
| `b` | `signed char` | integer | 1 |
| `B` | `unsigned char` | integer | 1 |
| `?` | `_Bool` | bool | 1 |
| `h` | `short` | integer | 2 |
| `H` | `unsigned short` | integer | 2 |
| `i` | `int` | integer | 4 |
| `I` | `unsigned int` | integer | 4 |
| `e` | (half precision) | float | 2 |
| `f` | `float` | float | 4 |
| `d` | `double` | float | 8 |
| `s` | `char[]` | bytes | |

## `struct` + `namedtuple`: a killer combo

A [`namedtuple`](https://docs.python.org/3/library/collections.html#collections.namedtuple) is a tuple whose fields also have names:

```python
from collections import namedtuple

Point = namedtuple('Point', ['x', 'y'])
p = Point(11, y=22)

p[0] + p[1]  # 33, indexable like a plain tuple
x, y = p     # unpacks like a tuple
p.x + p.y    # 33, fields are also accessible by name
p            # Point(x=11, y=22)
```

Its `_make` method builds one from any iterable:

```python
Point._make([11, 22])  # Point(x=11, y=22)
```

`unpack` returns a tuple, so the two fit together:

```python
from struct import unpack
from collections import namedtuple

data = b'Dremond   \x19\x00\xaa\x00'
Person = namedtuple('Person', ['name', 'age', 'height'])
person = Person._make(unpack('<10sHH', data))

print(person.age, person.height)  # 25 170
```

## Use case: Targa files

A Targa image (`*.tga`) starts with an 18-byte header:

| Field | Length | Name | Description |
| --- | --- | --- | --- |
| 1 | 1 byte | ID length | Length of the image ID field |
| 2 | 1 byte | Color map type | Whether a color map is included |
| 3 | 1 byte | Image type | Compression and color types |
| 4 | 5 bytes | Color map specification | Describes the color map |
| 5 | 10 bytes | Image specification | Image dimensions and format |

## Use case: TXD files

TXD files are RenderWare texture archives. A RenderWare stream is split into chunks. Each chunk has a 12-byte header and can be empty, hold data, or hold child chunks, depending on its type and its parent:

```text
uint32 - type
uint32 - size, including child chunks and/or data
uint32 - library ID stamp
```

A TXD file is a tree of these chunks:

```text
Texture Dictionary
├── Struct
├── Raster (one or more)
│   ├── Struct
│   └── Extension
└── Extension
```

## Conclusions

Reading binary files in Python comes down to four things:

- It is easy to use.
- You learn a lot along the way.
- There are libraries available.
- It is portable.

The original slides, in Portuguese, are on [Slides.com](https://slides.com/jaon/arquivos-binarios).
