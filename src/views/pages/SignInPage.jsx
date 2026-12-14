import SignInForm from "../../models/components/forms/signInForm";
import LogoAppBar from "../../models/components/LogoAppBar";


export default function SignInPage() {

  return (
    <div className="Signin">
      <LogoAppBar />
      <SignInForm />
    </div>
  ) 
}