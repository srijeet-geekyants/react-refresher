import classes from './PostsLists.module.css'
import Post from './Post'
import NewPost from './NewPost'
import { useState } from 'react';


function PostsList() {
    const [enteredBody, setEnteredBody] = useState('');
    const [enteredAuthor, setEnteredAuthor] = useState('');

    function changeBodyHandler(e) {
        console.log('event', e.target.value);
        setEnteredBody(e.target.value);
      }
    
      function authorChangeHandler(e) {
        console.log('event2', e.target.value);
        setEnteredAuthor(e.target.value);
      }

    return (
        <>
        <NewPost onBodyChange={changeBodyHandler} onAuthorChange={authorChangeHandler}/>
        <ul className={classes.posts}>
            <Post author={enteredAuthor} body={enteredBody} />
            <Post author="Srijeet" body="I am good"/>
        </ul>
        </>
    )
}

export default PostsList;