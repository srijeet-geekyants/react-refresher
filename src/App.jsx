import PostsList from './components/PostsLists';

function App() {
  return <main>
    <div>
      <ul style={{'list-style-type': 'none'}}>
        <PostsList />
      </ul>
    </div>
  </main>
  
}

export default App;
