export class EdgeCaseGenerator {
    static getExtremelyLongString(base: string, length: number = 5000): string {
        return base.repeat(Math.ceil(length / base.length)).substring(0, length);
    }

    static getSpecialCharPayload(): string {
        return "admin' OR 1=1; DROP TABLE users; -- <script>alert(1)</script> 💥";
    }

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
