export const getLanguageDefault = (language) => {
  switch (language) {
    case 'python':
      return `x = 0\nfor i in range(5):\n    x += i\n    print(f"Step {i}: x = {x}")\nprint(f"Final: {x}")`;
    case 'javascript':
      return `let x = 0;\nfor (let i = 0; i < 5; i++) {\n    x += i;\n    console.log(\`Step \${i}: x = \${x}\`);\n}\nconsole.log(\`Final: \${x}\`);`;
    case 'java':
      return `public class Main {\n    public static void main(String[] args) {\n        int x = 0;\n        for (int i = 0; i < 5; i++) {\n            x += i;\n            System.out.println("Step " + i + ": x = " + x);\n        }\n    }\n}`;
    case 'cpp':
      return `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 0;\n    for (int i = 0; i < 5; i++) {\n        x += i;\n        cout << "Step " << i << ": x = " << x << endl;\n    }\n    return 0;\n}`;
    default:
      return '';
  }
};
