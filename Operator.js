//Nullish

function initializeSettings(userConfig) {
  const settings = {
    OR: userConfig.timeout || 3000,
    Nullish: userConfig.timeout ?? 3000,
    
    enabled: userConfig.enabled ?? true
  };

  return settings;
}

const userInput = { timeout: 0, /*enabled: false*/ };
console.log(initializeSettings(userInput));

const userProfile = {
  account: {
    uname : 'charan',
    details: {
      getstatus: () => "Active"
    }
  }
};


//const Username = userProfile && userProfile.account && userProfile.account.details && userProfile.account.details.getstatus();

const status = userProfile?.account?.details?.getstatus?.();
console.log(`User Status: ${status ?? "No data Found"}`);
console.log(`User Name: ${userProfile?.account?.uname}`)
