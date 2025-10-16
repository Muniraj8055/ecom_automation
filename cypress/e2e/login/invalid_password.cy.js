import { loginPage } from "../../Pages/loginPage"
import loginData from '../../fixtures/loginData.json'
const loginObj = new loginPage()

describe('login test automation', ()=>{

     it('Login with Valid username and Invalid password',()=>{

        loginObj.openUrl()
        loginObj.enterUserName(loginData.username)
        loginObj.enterPassword(loginData.invalid_password)
        loginObj.clickLogin()
        loginObj.invalidEntryAsserion()
    })
})