import './MussoorieAtmosphere.css';

export function MussoorieAtmosphere() {
  return (
    <div className="mussoorie-atmosphere" aria-hidden="true">
      <div className="mussoorie-atmosphere__horizon" />
      <div className="mussoorie-cloud mussoorie-cloud--1" />
      <div className="mussoorie-cloud mussoorie-cloud--2" />
      <div className="mussoorie-cloud mussoorie-cloud--3" />
      <div className="mussoorie-rain">
        <span className="mussoorie-drop mussoorie-drop--1" />
        <span className="mussoorie-drop mussoorie-drop--2" />
        <span className="mussoorie-drop mussoorie-drop--3" />
        <span className="mussoorie-drop mussoorie-drop--4" />
        <span className="mussoorie-drop mussoorie-drop--5" />
        <span className="mussoorie-drop mussoorie-drop--6" />
        <span className="mussoorie-drop mussoorie-drop--7" />
        <span className="mussoorie-drop mussoorie-drop--8" />
      </div>
    </div>
  );
}
