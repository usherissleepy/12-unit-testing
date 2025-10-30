/* 
This function iterates through each account and makes a copy of the account object, adding it to the updated accounts array.
It then updates the balance of only the account whose owner matches the transaction owner.
Finally, it returns the updated accounts.
*/
const deposit = (accounts, transaction) => {
  let updatedAccounts = [];
  for (let i = 0; i < accounts.length; i++) {
    // Make a copy of the account object and add it to the updated accounts array.
    const account = { ...accounts[i] };
    updatedAccounts.push(account);

    // If the account owner matches the transaction owner, update the balance.
    if (account.owner === transaction.owner) {
      account.balance += transaction.amount;
    }
  }

  return updatedAccounts;
};

module.exports = { deposit };
