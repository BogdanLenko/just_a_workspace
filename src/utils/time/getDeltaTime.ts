export const getDeltaMs = (startTime: number) => {
    return Math.floor(Date.now() - startTime);
}