import './App.css';
import ChatRoom from './pages/ChatRoom';
import ClearChat from './pages/ClearChat';
import { Route, Switch } from 'wouter';

function App() {
  return (
    <div className="App" style={{justifyContent: 'center', display: 'flex'}}>
      <Switch>
        <Route path="/" component={ChatRoom} />
        <Route path="/clearChat" component={ClearChat} />
      </Switch>
    </div>
  );
}

export default App;
