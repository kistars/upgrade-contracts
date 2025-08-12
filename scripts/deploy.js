const { ethers, upgrades } = require("hardhat");

async function main() {
    const [signer1, signer2] = await ethers.getSigners();
    const token = "0x779877A7B0D9E8603169DdbD7836e478b4624789"; // sepolia chainlink
    const SwapV1 = await ethers.getContractFactory("SwapV1", signer1); // 使用signer1部署合约
    const swapV1 = await upgrades.deployProxy(SwapV1, [signer2.address, token], { initializer: "initialize" }); // 默认透明代理
    await swapV1.waitForDeployment();
    console.log("SwapV1 deployed to:", swapV1.target);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});