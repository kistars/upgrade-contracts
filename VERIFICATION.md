# 合约验证指南

本指南将帮助你使用Hardhat验证部署在Sepolia测试网上的合约。

## 前置要求

1. **Etherscan API密钥**
   - 访问 [Etherscan](https://etherscan.io/) 注册账户
   - 在个人资料中生成API密钥
   - 将API密钥添加到环境变量中

2. **环境变量配置**
   创建 `.env` 文件并添加以下内容：
   ```bash
   # Sepolia Network Configuration
   SEPOLIA_ALCHEMY_AK=your_alchemy_api_key_here
   SEPOLIA_PK_ONE=your_private_key_here
   SEPOLIA_PK_TWO=your_private_key_here
   
   # Etherscan API Key for contract verification
   ETHERSCAN_API_KEY=your_etherscan_api_key_here
   ```

## 验证步骤

### 1. 验证普通合约
```bash
npm run verify
```

### 2. 验证代理合约
```bash
npm run verify:proxy
```

### 3. 手动验证
```bash
npx hardhat verify --network sepolia <合约地址> [构造函数参数...]
```

## 验证脚本说明

### verify.js
- 用于验证普通合约
- 需要指定合约地址和构造函数参数

### verify-proxy.js
- 专门用于验证代理合约
- 可以同时验证代理合约和实现合约

## 常见问题

### 1. 合约已经被验证
如果看到 "Already Verified" 错误，说明合约已经被验证过了。

### 2. 验证失败
- 检查合约地址是否正确
- 确认构造函数参数是否匹配
- 验证网络配置是否正确

### 3. 代理合约验证
对于使用OpenZeppelin代理模式的合约：
- 主要验证代理合约地址
- 实现合约通常不需要单独验证

## 验证成功后

验证成功后，你可以在 [Sepolia Etherscan](https://sepolia.etherscan.io/) 上查看：
- 验证后的合约源代码
- 合约的ABI接口
- 合约的交互功能

## 注意事项

- 确保在正确的网络上验证合约
- 代理合约的验证可能需要特殊处理
- 保存好验证后的合约地址和ABI
