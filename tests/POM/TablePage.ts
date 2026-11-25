import { Page, Locator } from '@playwright/test'
import { readonly } from 'vue'

export class TablePage {
  readonly page: Page
  readonly monthheader: Locator
  readonly monthHeaderRow: {
    monthLabel: Locator
    expenseLabel: Locator
    expenseValue: Locator
    incomeLabel: Locator
    incomeValue: Locator
    amountLabel: Locator
    amountValue: Locator
  }
  readonly monthTableRow: Locator
  readonly tableRow: {
    idValue: Locator
    nameValue: Locator
    expenseValue: Locator
    incomeValue: Locator
    dateValue: Locator
    contactValue: Locator
    actions: {
      editButton: Locator
      deleteButton: Locator
    }
  }

  // constructor(page: Page) {
  //   this.page = page
  //   this.monthheader = page.getByTestId('tableMonthHead')
  //   this.monthHeaderRow = {
  //     monthLabel: this.monthheader.getByTestId('tableMonthHeadDate'),
  //     expenseLabel: this.monthheader.getByRole(),
  //   }
  }
}
