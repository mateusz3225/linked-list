class LinkedList {
    constructor() {
        this.head = null;
    }
    append(value) {
        const newNode = new Node(value);
        //this refers to 'const list'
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
            this.head.nextNode = this.head.nextNode.nextNode;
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
}


class Node {
    constructor(value= null, nextNode = null) {
        this.value = value;
        this.nextNode = nextNode;
    }
}
