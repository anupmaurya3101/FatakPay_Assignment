export const formatNumber = (num: number) => {
    const [integer, decimal] = num.toString().split(".");
    const lastThree = integer.slice(-3);
    const otherNumbers = integer.slice(0, -3);

    const newNumber =
        otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") +
        (otherNumbers ? "," : "") +
        lastThree;

    return decimal ? `${newNumber}.${decimal}` : newNumber;
}

export const getTimeDiffInSec = (dateTime: any) => {
    const futureDate = new Date(dateTime).getTime();
    const currentDate = new Date().getTime();
    const diffInSeconds = Math.floor((futureDate - currentDate) / 1000);
    return diffInSeconds;
}