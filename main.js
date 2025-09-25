//indexed from 1 to n

//const list = new LinkedList();
//list.append('1');
//list.append('2');
//list.append('3');
//list.prepend('4');
//list.append("dog");
//list.append("cat");
//list.append("parrot");
//list.append("hamster");
//list.append("snake");
//list.append("turtle");
//console.log(list.size());
//console.log(list.Gethead());
//console.log(list.tail());
//console.log(list.at(3));
//list.pop();
//console.log(list.contains('1'));
//console.log(list.find('3'));
//console.log(list.toString());
//console.log(list.insertAt(66, 2));
//console.log(list.removeAt(4));
//console.log(list.removeAt(2));
//console.log(list);
//console.log(list.toString());

const test = new HashMap(0.75,16);
 test.set('apple', 'red')
 test.set('banana', 'yellow')
 test.set('carrot', 'orange')
 test.set('dog', 'brown')
 test.set('elephant', 'gray')
 test.set('frog', 'green')
 test.set('grape', 'purple')
 test.set('hat', 'black')
 test.set('ice cream', 'white')
 test.set('jacket', 314)
 test.set('kite', 'pink')
 test.set('lion', 'golden')
 console.log(test.buckets);
console.log(test.length());
//console.log(test.clearALL());
//console.log(test.AllKeys());
//console.log(test.AllValues());
//console.log(test.entries());
console.log(test.has('lion'));
 console.log(test.buckets);

  test.set('moon', 'silver')
      test.set('lion', 'ooo')
   console.log(test.buckets);

  