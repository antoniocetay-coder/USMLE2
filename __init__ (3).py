import pytest
from pydantic import ValidationError

from app.models.question import Question


def valid_question_payload():
    return {
        "vignette": "A 24-year-old man presents with episodic dark urine after an infection.",
        "options": [
            {"letter": "A", "text": "IgA nephropathy", "tag": "IgA nephropathy"},
            {"letter": "B", "text": "Alport syndrome", "tag": "Alport syndrome"},
            {"letter": "C", "text": "Minimal change disease", "tag": "Minimal change disease"},
            {"letter": "D", "text": "Membranous nephropathy", "tag": "Membranous nephropathy"},
            {"letter": "E", "text": "Poststreptococcal glomerulonephritis", "tag": "PSGN"},
        ],
        "correct": "A",
        "explanations": {letter: f"Explanation for {letter}" for letter in "ABCDE"},
        "educational_objective": "Recognize the timing of IgA nephropathy.",
        "content_tags": ["IgA nephropathy"],
    }


def test_question_accepts_complete_five_option_payload():
    question = Question.model_validate(valid_question_payload())
    assert question.correct == "A"
    assert len(question.options) == 5


def test_question_rejects_less_than_five_options():
    payload = valid_question_payload()
    payload["options"] = payload["options"][:4]
    with pytest.raises(ValidationError):
        Question.model_validate(payload)


def test_question_rejects_missing_explanation():
    payload = valid_question_payload()
    del payload["explanations"]["E"]
    with pytest.raises(ValidationError):
        Question.model_validate(payload)

