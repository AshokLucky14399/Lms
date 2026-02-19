# AI Prompt Library

## 1. AI Mentor - Personalized Explanation
**Input:** `{{course_topic}}` from user query.
**Instructions:**
- **Objective:** Answer the user's question about `{{course_topic}}`.
- **Constraint:** Use Socratic method. Do not give the direct answer first.
- **Example Flow:**
    1. Ask: "That's a great question about `{{course_topic}}`. What do you think would happen if...?"
    2. Wait for user response.
    3. Correct/Compliment.
    4. Provide deeper context.
**Code:**
```yaml
prompt_template:
  role: "system"
  content: "You are an expert mentor in {{course_category}}. Use the Socratic method to explain concepts related to {{course_topic}}."
```

## 2. Auto Quiz Generator
**Input:** `{{module_content}}` (raw text or summary).
**Instructions:**
- **Objective:** Generates 5 multiple-choice questions based on the content.
- **Format:** JSON array.
**Code:**
```json
{
  "role": "user",
  "content": "Generate 5 multiple-choice questions based on the following text: {{module_content}}. Output strictly as JSON: [{\"question\": \"...\", \"options\": [\"A\", \"B\", \"C\", \"D\"], \"correct\": \"A\"}]"
}
```

## 3. Emotion Analyzer (Real-time Feedback)
**Input:** `{{user_message_history}}`.
**Instructions:**
- **Objective:** Detect user frustration or confusion.
- **Action:** Triggers "Help needed" flag if frustration > 0.7.
**Code:**
```python
# Simplified Logic (Backend)
sentiment = analyze_sentiment(user_message_history)
if sentiment['frustration'] > 0.7:
    alert_mentor(user_id)
```

## 4. Code Reviewer
**Input:** `{{submitted_code}}`.
**Instructions:**
- **Objective:** Review code for best practices, bugs, and style.
- **Constraint:** Be constructive but strict on security.
**Code:**
```yaml
prompt_template: "You are a senior software engineer. Review the following code snippet: {{submitted_code}}. Focus on: 1. Security vulnerabilities. 2. Performance bottlenecks. 3. Code readability. Provide specific line-by-line comments."
```
