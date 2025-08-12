const { ethers } = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners();
    console.log("Deploying contracts with the account:", deployer.address);
    const token = "0x779877A7B0D9E8603169DdbD7836e478b4624789"; // sepolia chainlink

    const SwapUUPSV1 = await ethers.getContractFactory("SwapUUPSV1");
    const swapUUPSV1 = await upgrades.deployProxy(SwapUUPSV1, [deployer.address, token], {
        initializer: "initialize",
        kind: "uups",
    });
    await swapUUPSV1.waitForDeployment();
    console.log("SwapUUPSV1 deployed to:", swapUUPSV1.target);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
