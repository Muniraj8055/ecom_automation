import { loginPage } from "../Pages/loginPage"
import loginData from '../fixtures/loginData.json'
const loginObj = new loginPage()



describe('login test automation', ()=>{

    it('Login with Valid username and password',()=>{

        loginObj.openUrl()
        loginObj.enterUserName(loginData.username)
        loginObj.enterPassword(loginData.password)
        loginObj.clickLogin()
        loginObj.successfulLoginAssersion()
    })

     it('Login with Invalid username and valid password',()=>{

        loginObj.openUrl()
        loginObj.enterUserName(loginData.invalid_username)
        loginObj.enterPassword(loginData.password)
        loginObj.clickLogin()
        loginObj.invalidEntryAsserion()
    })

     it('Login with Valid username and Invalid password',()=>{

        loginObj.openUrl()
        loginObj.enterUserName(loginData.username)
        loginObj.enterPassword(loginData.invalid_password)
        loginObj.clickLogin()
        loginObj.invalidEntryAsserion()
    })

     it('Login with empty fileds',()=>{

        loginObj.openUrl()
        loginObj.emptyusernamefield()
        loginObj.emptypasswordfield()
        loginObj.clickLogin()
        loginObj.emptyFieldAssertion()
    })

})