/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { Frown, TriangleAlert, CircleAlert, CircleCheck } from 'lucide-react';
import "./App.css";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
      </div>
      <hr />
      <div
        className="alert-components-section"
        css={css`
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-width: 750px;
          margin: 20px auto;
        `}
      >
        {/* Render ตัว Alert 4 แบบ */}
        <Alert
          bgColor="#F9C8C8"
          icon={<Frown size={24} />}
          text="This is error alert box"
        />
        <Alert
          bgColor="#F9D9C8"
          icon={<TriangleAlert size={24} />}
          text="This is a warning alert box"
        />
        <Alert
          bgColor="#F9EBC8"
          icon={<CircleAlert size={24} />}
          text="This is an info alert box"
        />
        <Alert
          bgColor="#CEF7CD"
          icon={<CircleCheck size={24} />}
          text="This is a success alert box"
        />
      </div>
    </div>
  );
}

export default App;
