import { loginPage } from "../../Pages/loginPage"
import loginData from '../../fixtures/loginData.json'
const loginObj = new loginPage()

describe('login test automation', ()=>{

     it('Login with Invalid username and valid password',()=>{

        loginObj.openUrl()
        loginObj.enterUserName(loginData.invalid_username)
        loginObj.enterPassword(loginData.password)
        loginObj.clickLogin()
        loginObj.invalidEntryAsserion()
    })

})