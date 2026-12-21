il faut des modificateurs (bonheur / stats) persistants
ex:

- manger nourriture cuisinée
- feu
- mort / départ
- danse

```ts
// Cooked food
{
    targets: ['happiness'],
    duration: 30,
    value: 5,
    decreasing: true,
}

// Fire
{
    targets: ['heat','brightness'],
    duration: 10,
    value: 2,
    decreasing: false,
}

// Fire
{
    name: 'fire',
    effects: [
        { target: 'heat', value: 3 },
        { target: 'brightness', value: 2 },
    ],
    duration: 10,
    decreasing: false,
}
```

`targets` = tableau ?
ou `target` = string, et donc séparation des effets des modificateurs ?

à chaque tick :

- duration--
- si `decreasing` alors value -= value / duration
- si `duration <= 0` alors supprimer le modificateur

tableau ou objet ?

```ts
const modifiers = {
    fire: {},
    x: {},
}
```

```ts
const modifiers = [
    {...},
    {...},
]; // need to add an identifying property
```

tableau: accès à .includes(), .filter(), .some()
objet: mise à jour plus facile (modifiers.fire = {...})
