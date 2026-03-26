export default function StuffForm( addStuff) {

  const handleSubmit = (event) =>{
    event.preventDefault();

    const form = event.target
    const name = event.name.value
    const price = parseFloat(event.price.value)

  //   // Validation
  // if (!name.trim()) {
  //   alert("Please enter a name");
  //   return;
  // }
  
  // if (isNaN(price) || price <= 0) {
  //   alert("Please enter a valid price");
  //   return;
  // }
    const newForm = {
      name: name.trim(),
      price: price
    }

    // Call the function passed from parent
    addStuff(newForm) //since addStuff is a prop, This can calls addStuff in the parent
    form.reset()

  }

  return (
    <form className="stuff-form">
      <p>Stuff name</p>
      <input type="search" placeholder="Banana" />

      <p>Stuff price</p>
      <input type="search" placeholder="15" />

      <button>Add Stuff</button>
    </form>
  );
}
