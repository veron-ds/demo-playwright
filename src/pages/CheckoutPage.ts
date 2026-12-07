import {Locator, Page} from '@playwright/test';
import { CheckoutInfo } from '@src/data/users';

export class CheckoutPage {
  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.getByTestId('checkout');
        this.firstNameInput = page.getByTestId('firstName');
        this.lastNameInput = page.getByTestId('lastName');
        this.postalCodeInput = page.getByTestId('postalCode');
        this.continueButton = page.getByTestId('continue');
        this.finishButton = page.getByTestId('finish');
        this.completeHeader = page.getByTestId('complete-header');  

    }   
    
    async goToCheckout(): Promise<void> {
        await this.checkoutButton.click();
    }
    
    async fillShippingInfo(valid: CheckoutInfo): Promise<void> {
        await this.firstNameInput.fill(valid.firstName);
        await this.lastNameInput.fill(valid.lastName);
        await this.postalCodeInput.fill(valid.postalCode);
        await this.continueButton.click(); //proceed to checkout after filling the shipping info
    }

    async finishOrder(): Promise<void> {
        await this.finishButton.click();
    }

    async completeCheckout(valid: CheckoutInfo): Promise<void> {
        await this.goToCheckout();
        await this.fillShippingInfo(valid);
        await this.finishOrder();
    }

}