import QuestionArea from "@/components/test_components/QuestionArea";
import QuestionPalette from "@/components/test_components/QuestionPalette";
import TestHeader from "@/components/test_components/TestHeader";
import { useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
import TabWarningModal from "@/components/test_components/TabSwitchWarning";
import SubmitConfirmationModal from "@/components/test_components/TestSubmitModal";

    const initialQuestions = [
        {
            id: 1,
            question: "What is 2 + 2?",
            options: ["1", "2", "3", "4"],
        },
        {
            id: 2,
            question: "Capital of France?",
            options: ["Berlin", "Madrid", "Paris", "Rome"],
        },
    ];
export default function Test() {

    const [questions] = useState(initialQuestions);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [visited, setVisited] = useState({});
    const [marked, setMarked] = useState({});
    const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
    const currentQuestion = questions[currentIndex];
    // const [tabSwitchCount, setTabSwitchCount] = useState(0);
    // const [showWarning, setShowWarning] = useState(false);
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    const attemptedCount = Object.keys(answers).length;


    const navigate=useNavigate();
    const getStatus = (id) => {
        if (!visited[id]) return "not-visited";
        if (marked[id]) return "marked";
        if (answers[id] !== undefined) return "answered";
        return "visited";
    };
    useEffect(() => {
        const id = currentQuestion.id;
        setVisited((prev) => ({ ...prev, [id]: true }));
    }, [currentIndex]);

    const handleAnswer = (questionId, optionIndex) => {
        setAnswers((prev) => ({
            ...prev,
            [questionId]: optionIndex,
        }));
    };
    const toggleMark = (questionId) => {
        setMarked((prev) => ({
            ...prev,
            [questionId]: !prev[questionId],
        }));
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    // handleSubmit();
                    confirmSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    //Tab Switch Logic
    // useEffect(() => {
    //     const handleVisibility = () => {
    //         if (document.hidden) {
    //             setTabSwitchCount(prev => {
    //                 const newCount = prev + 1;

    //                 if (newCount >= 3) {
    //                     // handleSubmit(); // Auto submit after 3
    //                     terminateTest();
    //                 } else {
    //                     setShowWarning(true); // Show warning popup
    //                 }

    //                 return newCount;
    //             });
    //         }
    //     };

    //     document.addEventListener("visibilitychange", handleVisibility);
    //     return () =>
    //         document.removeEventListener("visibilitychange", handleVisibility);
    // }, []);


    useEffect(() => {
        const disable = e => e.preventDefault();
        document.addEventListener("contextmenu", disable);
        return () => document.removeEventListener("contextmenu", disable);
    }, []);

    const handleSubmit = () => {
        setShowSubmitModal(true);
    };
    const confirmSubmit = () => {
        if (timeLeft === 0) return; // prevent duplicate
        console.log("Submitted Answers:", answers);
        navigate("/testsuccess");
    };
    const terminateTest=()=> {
        navigate("/testterminate");
    }
    return (
        <>
            <div className="min-h-screen! flex! flex-col! bg-gray-50! relative">
                <TestHeader
                    timeLeft={timeLeft}
                    onSubmit={handleSubmit}
                    questions={questions}
                    answers={answers}
                    marked={marked}
                />

                <div className="flex! flex-1!">
                    <QuestionArea
                        question={currentQuestion}
                        answer={answers[currentQuestion.id]}
                        onAnswer={handleAnswer}
                        onMark={toggleMark}
                        onNext={() =>
                            setCurrentIndex((prev) =>
                                prev < questions.length - 1 ? prev + 1 : prev
                            )
                        }
                        onPrev={() =>
                            setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev))
                        }
                    />

                    <QuestionPalette
                        questions={questions}
                        currentIndex={currentIndex}
                        setCurrentIndex={setCurrentIndex}
                        getStatus={getStatus}
                    />
                    {/* <TabWarningModal
                        isOpen={showWarning}
                        count={tabSwitchCount}
                        onClose={() => setShowWarning(false)}
                    /> */}
                    <SubmitConfirmationModal
                        isOpen={showSubmitModal}
                        onClose={() => setShowSubmitModal(false)}
                        onConfirm={confirmSubmit}
                        totalQuestions={questions.length}
                        attemptedCount={attemptedCount}
                    />

                </div>
            </div>
        </>
    )
}