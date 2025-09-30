// different syntax for module imports css
import classes from './Post.module.css'

const names = ['Hello', 'World', 'PostBox'];

function Post(props) {
    let randomNumer = Math.random();
    const chosenName =  randomNumer > 0.5 ? names[0] : names[1];

    console.log(classes);
    return (
        <div className={classes.post}>
            {/* <p className={classes.text}>{chosenName} {randomNumer}</p> */}
            <p className={classes.author}>{props.author}</p>
            <p className={classes.text}>{props.body}</p>
        </div>
    )
}

export default Post;


/* elements with lowercase component name are treated as React default components 
* So all the elements (custom made) should be marked as uppercase for the first 
* letter of the components. Here it's "Post" instead of "post" 
*/