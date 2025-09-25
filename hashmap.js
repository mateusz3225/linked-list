class HashMap {
    constructor(loadfactor,capacity) {
        this.loadfactor = loadfactor;
        this.capacity=capacity;
        this.buckets = Array.from({ length:16 }, () => new LinkedList());

    }
    hash(key) {
   let hashCode = 0;
      
   const primeNumber = 31;
   for (let i = 0; i < key.length; i++) {
     hashCode = primeNumber * hashCode + key.charCodeAt(i);
   }

   return hashCode;
 }
    set(key,value) {
        const BeforeInsertion = this.length();
       const Bucket  = this.hash(key)% this.capacity;
       if (Bucket < 0 || Bucket >= this.buckets.length) {
        throw new Error("Trying to access index out of bounds");
            }
       this.buckets[Bucket].append(key,value);
       if (BeforeInsertion !== this.length()) {
        this.loadfactor = (this.length()/this.capacity);
        console.log(this.loadfactor);
       }
       if(this.loadfactor>0.75) {
        this.MoreCapacity();
        this.loadfactor = (this.length()/this.capacity);
       }
    }
    get(key) {
        const Bucket  = this.hash(key)% this.capacity;
        if (this.buckets[Bucket].findKeyValue(key)!==null) {
       return this.buckets[Bucket].findKeyValue(key)}
       else return ;
        
    }
    has(key) {
        const Bucket  = this.hash(key)% this.capacity;
        if (this.buckets[Bucket].findKeyValue(key)!==null) {
       return true}
       else return false;
        
    }
    remove(key) {
        const Bucket  = this.hash(key)% this.capacity;
        const At = this.buckets[Bucket].findKeyIndex(key);
         this.buckets[Bucket].removeAt(At);
    }
    length(SizeOFHash=0) {
        this.buckets.forEach((bucket) => {
            
            SizeOFHash += bucket.size();
            
            
        } );
          return SizeOFHash;
    }
    clearALL() {
         this.buckets.forEach((bucket) => {
            bucket.head=null;
           
            
        } );
    }
    AllKeys() {
        let Temparr=[];
        this.buckets.forEach((bucket) => {
           if(bucket.head) {
                 Temparr.push(bucket.ReturnAllKeys());
           } 
        });
        return Temparr;
    }
    AllValues() {
        let Temparr=[];
        this.buckets.forEach((bucket) => {
           if(bucket.head) {
                 Temparr.push(bucket.ReturnAllValues());
           } 
        });
        return Temparr;
    }
    entries() {
        let Temparr=[];
        this.buckets.forEach((bucket) => {
           if(bucket.head) {
                 Temparr.push(bucket.ReturnPairs());
           } 
        });
        return Temparr;
    }
    MoreCapacity() {
        this.capacity *=2;
         let TempBuckets = Array.from({ length: this.capacity }, () => new LinkedList());
        let Allentries = this.entries();
        
        Allentries.forEach(item => {
            let key= item[0][0];
            let value=item[0][1];
            const Bucket = this.hash(key) % this.capacity;
            TempBuckets[Bucket].append(key,value);
            if(item[1]) {
               let key= item[1][0];
            let value=item[1][1];
            const Bucket = this.hash(key) % this.capacity;
            TempBuckets[Bucket].append(key,value); 
            }
        });
        this.buckets= TempBuckets;
         
    }
    

}
//const Hashmap = new HashMap(0.75,16);
//Hashmap.set('rama', 'www');
//Hashmap.set('sita', '2');
//console.log(Hashmap.buckets);
///console.log(Hashmap.get('siwwta'));
//Hashmap.remove('sita');
//console.log(Hashmap.buckets);
//console.log(Hashmap.length());
//console.log(Hashmap.clearALL());
//console.log(Hashmap.AllKeys());
//console.log(Hashmap.AllValues());
//console.log(Hashmap.entries());
//console.log(Hashmap.buckets);
//Hashmap.MoreCapacity();