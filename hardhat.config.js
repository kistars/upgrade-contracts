require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();
require("@openzeppelin/hardhat-upgrades");
require("@nomicfoundation/hardhat-verify");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      url: `https://eth-sepolia.g.alchemy.com/v2/${process.env.SEPOLIA_ALCHEMY_AK}`,
      accounts: [process.env.SEPOLIA_PK_ONE, process.env.SEPOLIA_PK_TWO],
    },
  },
  etherscan: {
    apiKey: {
      sepolia: process.env.ETHERSCAN_API_KEY,
    },
  },
  mocha: {
    timeout: 40000,
    reporter: 'spec',
    reporterOptions: {
      maxDiffSize: 0,
      showDiff: false
    }
  }
};
