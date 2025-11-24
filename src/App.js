import './App.css';
import EHRcomponent from './component/EHRcomponent';
import PatientExperience from './component/PatientExperience';
import MedicalPracticeMarketing from './component/MedicalPracticeMarketing';
import BillingCompanies from './component2/BillingCompanies';
import BillingandPayments from './component2/BillingandPayments';
function App() {
  return (
    <div>
    <div className="components_row">
      <EHRcomponent/>
      <PatientExperience/>
      <MedicalPracticeMarketing/>
    </div>
    <div className="components_row">
    <BillingandPayments/>
    <BillingCompanies/>
    </div>
    </div>
  );
}

export default App;
