async function main() {
  // Get the signer of the tx and address for deploying the contracts
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // Deploy MediTraceNFT (ERC721 for medical record ownership NFTs)
  const MediTraceNFT = await ethers.getContractFactory("MediTraceNFT", deployer);
  const nftContract = await MediTraceNFT.deploy();
  console.log("MediTraceNFT deployed at:", nftContract.target);

  // Deploy AccessControl (manages access permissions based on NFTs)
  const AccessControl = await ethers.getContractFactory("AccessControl", deployer);
  const accessContract = await AccessControl.deploy();
  console.log("AccessControl deployed at:", accessContract.target);

  // Deploy RecordRegistry (registers hashes associated with NFTs)
  const RecordRegistry = await ethers.getContractFactory("RecordRegistry", deployer);
  const registryContract = await RecordRegistry.deploy();
  console.log("RecordRegistry deployed at:", registryContract.target);

  // Deploy PatientManager (manages patient profiles linked to NFTs)
  const PatientManager = await ethers.getContractFactory("PatientManager", deployer);
  const managerContract = await PatientManager.deploy();
  console.log("PatientManager deployed at:", managerContract.target);

  // Deploy Verifier (verifies record hashes with access checks)
  const Verifier = await ethers.getContractFactory("Verifier", deployer);
  const verifierContract = await Verifier.deploy();
  console.log("Verifier deployed at:", verifierContract.target);

  // Note: These contracts are interrelated; use deployed addresses in function calls (e.g., grantAccess passes nftContract address).
}

main().catch(console.error);