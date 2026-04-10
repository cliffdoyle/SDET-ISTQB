export class EdgeCaseGenerator {
    /**
     * Generates a string with extreme length
     */
    static getExtremelyLongString(base: string, length: number = 5000): string {
        return base.repeat(Math.ceil(length / base.length)).substring(0, length);
    }

    /**
     * Generates a string with special characters and SQL injection payloads
     */
    static getSpecialCharPayload(): string {
        return "admin' OR 1=1; DROP TABLE users; -- <script>alert(1)</script> 💥";
    }

    /**
     * Generates an array of invalid email formats
     */
    static getInvalidEmails(): string[] {
        return [
            "plainaddress",
            "#@%^%#$@#$@#.com",
            "@example.com",
            "Joe Smith <email@example.com>",
            "email.example.com",
            "email@example@example.com",
            "あいうえお@example.com",
            "email@example.com (Joe Smith)",
            "email@111.222.333.44444"
        ];
    }
}
