# A walk in three cities

Notes taken on the way, **as they came**. Nothing here is a guide.

## Before leaving

- [x] Book the train
- [x] Pack the camera
- [ ] Learn to say *thank you* in each language

> The best moment of a trip is the evening before.

## The stops

| City     | Nights | Weather |
| -------- | -----: | ------- |
| Lisbon   |      3 | Sunny   |
| Zürich   |      1 | Rain    |
| København |     2 | Wind    |

1. Walk first, visit after.
2. Ask where people have lunch.
3. Keep half a day for nothing.

## A small script

The nights add up with a line of `reduce` :

```js
const nights = [ 3 , 1 , 2 ] ;

const total = nights.reduce( ( sum , count ) => sum + count , 0 ) ;

console.log( `${ total } nights` ) ; // 6 nights
```

## What a file cannot do here

The HTML is left out : <b onclick="alert( 'no' )">this stays a text</b>. An image is a
link, never loaded by itself : ![A photo on another site](https://example.com/photo.jpg).
A [link to a site](https://example.com) opens in a new tab.
