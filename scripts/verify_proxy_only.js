const { ethers, upgrades } = require("hardhat");

async function main() {
    const proxyAddress = "0xb50a26b53eE301E1b38768AeF665C7C2d5937D83";

    console.log("正在验证UUPS代理合约...");
    console.log("代理合约地址:", proxyAddress);

    try {
        // 获取代理合约的实现地址
        const implementationAddress = await upgrades.erc1967.getImplementationAddress(proxyAddress);
        console.log("实现合约地址:", implementationAddress);

        // 验证代理合约 - 使用正确的验证方法
        console.log("\n开始验证代理合约...");

        // 对于UUPS代理，我们需要验证代理合约本身
        await hre.run("verify:verify", {
            address: proxyAddress,
            contract: "contracts/proxy/ERC1967Proxy.sol:ERC1967Proxy",
            constructorArguments: [],
        });

        console.log("✅ 代理合约验证成功!");

    } catch (error) {
        if (error.message.includes("Already Verified")) {
            console.log("✅ 代理合约已经被验证过了!");
        } else {
            console.error("❌ 验证失败:", error.message);
            console.log("\n尝试使用OpenZeppelin验证插件...");

            try {
                // 使用OpenZeppelin的验证方法
                await hre.run("verify:verify", {
                    address: proxyAddress,
                    constructorArguments: [],
                });
                console.log("✅ 使用OpenZeppelin验证成功!");
            } catch (error2) {
                console.error("❌ OpenZeppelin验证也失败:", error2.message);
            }
        }
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
