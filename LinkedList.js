class LinkedList {
    constructor() {
        this.head = null;
    }
    append(key,Value) {
        const newNode = new Node(key,Value);
        //check if key exists already then rewrite the value;
        if (this.containsKey(key)===true){
            console.log(`this ${key} alreadu exists`);
            let current = this.head;
            for(let i=1; i<=this.findKeyIndex(key);i++) {
                if(i===this.findKeyIndex(key)) {
                    current.value = Value;
                    return;
                }
                current=current.nextNode;
               
            }
        }
       if (!this.head) {
        this.head = newNode;
       }
       else {
        let current = this.head;
        while(current.nextNode) {
            current=current.nextNode;
        }
        {current.nextNode = newNode}
       }
    }

    prepend(value){
        
        const newNode = new Node(value);
        newNode.nextNode = this.head;
        this.head = newNode;
        
        
    }
     size() {
        let size = 1;
        let current = this.head;
        if(this.head == null) {return 0;}
        while (current.nextNode) {
            current = current.nextNode;
            size +=1;
        }
        return size;
    }
     Gethead() {
        let wow =  this.head;
        return wow;
    }
    tail() {
        let current = this.head;
        while (current.nextNode) {
            current = current.nextNode;
            
    } return current;
    }
    at(index) {
        let current = this.head;
        for (let i = 1; i<=index; i++)
        {
            if(i=== index) {
            console.log(current);
            }
            current = current.nextNode;
        }
    }
    pop() {
        let current= this.head;
        for (let i=1; i<this.size(); i++) {
            current = current.nextNode;
            console.log(current);
            if (i == this.size()-2) {
                current.nextNode =null;
            }}
    }
    contains(Value) {
        let current= this.head;
        if (Value == this.head.value) return true;
        while (current.nextNode) {
            current = current.nextNode;
            if ( current.value == Value) {
                return true
            }
    } return false;
    }
    containsKey(Key) {
        let current= this.head;
        if (!this.head) return false;
        if (Key == this.head.key) return true;
        while (current.nextNode) {
            current = current.nextNode;
            if ( current.key == Key) {
                return true
            }
    } return false;
    }




    find(Value) {
        let current= this.head;
        let i =1;
        if (Value === this.head.value) return i;
        while (current.nextNode) {
            i++;
            current = current.nextNode;
            if ( current.value == Value) {
                return i;
            } 
    } return false;
    }
    findKeyValue(keyy) {
        let current= this.head;
        let i =1;
        if (keyy === this.head.key) return this.head.value;
        while (current.nextNode) {
            i++;
            current = current.nextNode;
            if ( current.key == keyy) {
                return current.value;
            } 
    } return null;
    }
findKeyIndex(Key) {
        let current= this.head;
        let i =1;
        if (Key === this.head.key) return i;
        while (current.nextNode) {
            i++;
            current = current.nextNode;
            if ( current.key == Key) {
                return i;
            } 
    } return false;
    }


    toString() {
        let string = '';
         let current= this.head;
         string += `(${current.value})`
         current= current.nextNode;
        while (current) {
            string += ` -> (${current.value})`
            current = current.nextNode;
        }
        string += ` -> null`
            return string;
    }
    insertAt(value,index) {
            let current = this.head;
            const newNode = new Node(value);
            if(index === 1) {
                
            newNode.nextNode = this.head;
            this.head = newNode;
            }
            for (let i=1; i<=index-1; i ++) {
                if (i<=index-1) {
                newNode.nextNode = current.nextNode;
                current.nextNode= newNode;
                }
            }
            
        }
    removeAt(index) {
        let i = 1;
        let current = this.head;
        if (i=== index) {
            this.head.value = this.head.nextNode.value;
            this.head.key = this.head.nextNode.key;
            this.head.nextNode = this.head.nextNode.nextNode;
        }
        if(index===2) {
        if(this.head.nextNode!== null && this.head.nextNode.nextNode !==null)
        {this.head.nextNode.value = this.head.nextNode.nextNode.value
        
            this.head.nextNode.key = this.head.nextNode.nextNode.key;
            this.head.nextNode.nextNode = this.head.nextNode.nextNode.nextNode;}
            else {console.log('wow');this.head.nextNode=null;}
        }

               while(current.nextNode) {
                i++
                
                if (i === index-1){
                    console.log(current.nextNode);
                    current.nextNode.nextNode= current.nextNode.nextNode.nextNode;
                    
                    
                    
                    return;
                }
                    current=current.nextNode;

                    console.log(i,current);
               }
    }
    ReturnAllKeys() {
        let Temparr = [];
        const Size = this.size();
        let current = this.head;
        for (let i=1;i<=Size;i++) {
            Temparr.push(current.key);
            current= current.nextNode;
        }
        //console.log(Temparr);
        return Temparr;
    }
    ReturnAllValues() {
        let Temparr = [];
        const Size = this.size();
        let current = this.head;
        for (let i=1;i<=Size;i++) {
            Temparr.push(current.value);
            current= current.nextNode;
        }
        //console.log(Temparr);
        return Temparr;
    }
    ReturnPairs() {
        let Temparr = [];
        const Size = this.size();
        let current = this.head;
        for (let i=1;i<=Size;i++) {
            Temparr.push([current.key,current.value]);
           
            current= current.nextNode;
        }
        //console.log(Temparr);
        return Temparr;
    }
}


class Node {
    constructor(key=null,value= null, nextNode = null) {
        this.key=key;
        this.value = value;
        this.nextNode = nextNode;
    }
}
