const { ethers } = require("hardhat");

async function main() {
    // 合约地址 - 请替换为你实际部署的合约地址
    const contractAddress = "0x73232885c85890E4829A1fa34d24Ed8ACD2407cC";

    // 这个合约没有构造函数，只有initialize函数
    // 所以不需要constructorArguments
    const constructorArguments = [];

    console.log("开始验证合约...");
    console.log("合约地址:", contractAddress);

    try {
        // 验证合约
        await hre.run("verify:verify", {
            address: contractAddress,
            constructorArguments: constructorArguments,
        });

        console.log("✅ 合约验证成功！");
        console.log("你可以在 Etherscan 上查看验证后的合约代码");
    } catch (error) {
        if (error.message.includes("Already Verified")) {
            console.log("✅ 合约已经被验证过了");
        } else {
            console.error("❌ 合约验证失败:", error.message);
        }
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
