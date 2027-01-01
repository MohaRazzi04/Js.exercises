// onjects


let car ={
    Make: "Toyota",
    Model: "Land Cruiser",
    Year: 2024,

    satrt: ()=>{
        console.log("the car has started");
        
    },
    drive: function(){
        console.log("the" + this.Make + " " + this.Model + "is driving");
        
    }

}

console.log(car.satrt());
console.log(car.drive());

