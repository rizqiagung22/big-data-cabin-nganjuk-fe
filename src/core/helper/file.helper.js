export const extractFilename = (s) => {
    const filePath = s.replace(/(\.\/|\.vue)/g, "");
    const lastSlashIndex = filePath.lastIndexOf("/");
    const fileName = filePath.substring(lastSlashIndex + 1);
    return fileName;
};
