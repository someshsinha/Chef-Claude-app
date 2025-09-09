import {useState} from "react"
import ReactMarkdown from "react-markdown"
import {getRecipeFromMistral} from "./ai.js"

function Main(){
    const[ingridients,updateList]=useState([]);
    const[recipe,updateRecipe]=useState("");
    const ingridientsList=ingridients.map((ingridient,index)=>{
        return <li key={index}>{ingridient}</li>;
    })
    function handleSubmit(formData)
    {
        const item=formData.get("ingridient");
        // console.log(item);
        if(item.length>0)updateList(previousItem=>[...previousItem,item]);
    }
    async function renderIngridients(){
        const response=await getRecipeFromMistral(ingridients);
        updateRecipe(response);
    }
    return (

        <div className="Main">
            <div className={"Upper"}>
            <form action={handleSubmit} className={"Form"}>
                <input type="text" placeholder={"e.g. oregano"}
                aria-label={"Add ingridients"}
                name={"ingridient"}/>
                <button>+Add ingredient</button>
            </form>
                {
                    ingridientsList.length>0 &&
                <ul className={"Itemlist"}>
                <div className={"Inbetween"}>
                        <h2>Ingridients on hand:</h2>
                    {ingridientsList}
                </div>
            </ul>
                }
            </div>
            {
                ingridientsList.length>3 &&
                <div className={"bottomElement"}>
                <div className={"First"}>
                <h3>Ready for a recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
                </div>
                <div className={"Second"}>
                    <button onClick={renderIngridients}>Get a recipe</button>
                </div>
                </div>
            }
            {recipe && <div className={'Response'}><ReactMarkdown>{recipe}</ReactMarkdown></div>}
        </div>
    )
}
export default Main;