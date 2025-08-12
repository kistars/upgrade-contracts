// 写一个测试用例，测试SwapV1合约的setToken函数
const { ethers, upgrades } = require("hardhat");
const { expect } = require("chai");

describe("SwapV1", function () {
    let signer1, signer2, token;
    before(async function () {
        [signer1, signer2] = await ethers.getSigners();
        token = "0x779877A7B0D9E8603169DdbD7836e478b4624789"; // sepolia chainlink
    });

    it.only("should set the token", async function () {
        const proxyAddress = "0x937AF9859360041B5EF36949B3729a2F6987Dd24";
        const SwapV1 = await ethers.getContractFactory("SwapV1");
        const contract = await SwapV1.attach(proxyAddress);

        console.log("admin:", await upgrades.erc1967.getAdminAddress(proxyAddress));
        console.log("implementation:", await upgrades.erc1967.getImplementationAddress(proxyAddress));

        const tokenAddress = await contract.token();
        expect(tokenAddress.toString()).to.equal(token);
        const owner = await contract.owner();
        console.log("owner:", owner);
    });
    
});