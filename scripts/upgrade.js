const { ethers } = require("hardhat");

async function main() {
    const proxyAddress = "0x937AF9859360041B5EF36949B3729a2F6987Dd24";
    const SwapV2 = await ethers.getContractFactory("SwapV2");
    const swapV2 = await upgrades.upgradeProxy(proxyAddress, SwapV2);
    console.log("Upgrade success", swapV2.target);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});