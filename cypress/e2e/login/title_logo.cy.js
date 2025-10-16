import { loginPage } from "../../Pages/loginPage"
import loginData from '../../fixtures/loginData.json'
const loginObj = new loginPage()

describe('login test automation', ()=>{

    it('Verifying Title logo and Product text',()=>{

        loginObj.openUrl()
        loginObj.enterUserName(loginData.username)
        loginObj.enterPassword(loginData.password)
        loginObj.clickLogin()
        loginObj.productLogoAssersion()
        loginObj.logoAssertion()
    })
})