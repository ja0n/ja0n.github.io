import { DraggableWindow } from '../DraggableWindow'

export const DailyRoutineWindow = () => {
  return (
    <DraggableWindow id="daily-routine" style={{ width: '320px' }}>
      <div className="title-bar">
        <div className="title-bar-text">Daily Routine</div>
      </div>
      <div className="window-body">
        <p>There are so many possibilities, let's start with the basics:</p>
        <ul>
          <li>Wake up</li>
          <li>Eat trash</li>
          <li>Get hit by a car</li>
        </ul>
        Here, take something to help..
        <pre className="camouflage">
          {` ˚∧＿∧  　+        —̳͟͞͞💗
(  •‿• )つ  —̳͟͞͞ 💗         —̳͟͞͞💗 +
(つ　 <                —̳͟͞͞💗
｜　 _つ      +  —̳͟͞͞💗         —̳͟͞͞💗 ˚
\`し´`}
        </pre>
      </div>
      <div className="status-bar">
        <p className="status-bar-field">Press F1 for help</p>
        <p className="status-bar-field">F1??</p>
        <p className="status-bar-field">CPU Usage: 13%</p>
      </div>
    </DraggableWindow>
  )
}
