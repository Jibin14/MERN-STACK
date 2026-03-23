import React from "react";
import { Row, Col, Card, Form, Button, Image, Tab, Tabs } from "react-bootstrap";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./Profile.css";
import { useDispatch, useSelector } from "react-redux";
import { userLoginData } from "../redus/userSlicer";

const Profile = () => {
  const { user } = useSelector((state) => state.userState);
  const dispatch = useDispatch();
  dispatch(userLoginData(user));
  console.log("data", user);

  return (
    <div>

      <Row className="g-4">

        {/* Left Profile Card */}
        <Col md={4}>
          <Card className="profile-card text-center p-4">

            {/* Profile Image */}
            <div className="profile-image-wrapper">
              <Image
                src="https://randomuser.me/api/portraits/men/32.jpg"
                roundedCircle
                width="130"
                className="profile-img"
              />
            </div>

            {/* Details Under Photo */}
            <div className="profile-details">
              <h4 className="student-name">{user?.fullName ?? null}</h4>

              <p className="mb-1">Register No: {user?.registerNo}</p>
              <p className="mb-1">B.Tech - {user?.department}</p>
              <p className="mb-1">Semester: {user?.semester}</p>
              <p className="advisor-text">Academic Advisor: {user?.advisor}</p>

              <Button className="edit-btn">
                Edit Profile
              </Button>

              <div className="contact-info">
                <p><FaPhone className="me-2" />{user?.phone}</p>
                <p><FaEnvelope className="me-2" /> {user?.email}</p>
                <p><FaMapMarkerAlt className="me-2" /> {user?.presentAddress}</p>
              </div>
            </div>

          </Card>
        </Col>
        {/* Right Info Section */}
        <Col md={8}>
          <Card className="p-4 info-card">
            <Tabs defaultActiveKey="personal" className="mb-3">

              {/* Personal Info Tab */}
              <Tab eventKey="personal" title="Personal Info">
                <Row>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control defaultValue={user?.fullName ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>DOB</Form.Label>
                      <Form.Control defaultValue={user?.dob ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Gender</Form.Label>
                      <Form.Control defaultValue={user?.gender ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Blood Group</Form.Label>
                      <Form.Control defaultValue={user?.bloodGroup ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Department</Form.Label>
                      <Form.Control defaultValue={user?.department ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Admission Year</Form.Label>
                      <Form.Control defaultValue={user?.admissionYear ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Present Address</Form.Label>
                      <Form.Control defaultValue={user?.presentAddress ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Local Guardian</Form.Label>
                      <Form.Control defaultValue={user?.localGuardian ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Guardian Contact</Form.Label>
                      <Form.Control defaultValue={user?.guardianContact ?? null} readOnly />
                    </Form.Group>
                  </Col>

                </Row>
              </Tab>

              {/* Academic Info Tab */}
              <Tab eventKey="academic" title="Academic Info">
                <Row>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control defaultValue={user?.fullName ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Rank</Form.Label>
                      <Form.Control defaultValue={user?.rank ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Department</Form.Label>
                      <Form.Control defaultValue={user?.department ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Admission Year</Form.Label>
                      <Form.Control defaultValue={user?.admissionYear ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Current Semester</Form.Label>
                      <Form.Control defaultValue={user?.semester ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Attendence %</Form.Label>
                      <Form.Control defaultValue={user?.attendancePercentage ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Assignments</Form.Label>
                      <Form.Control defaultValue={user?.assignments ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Projects</Form.Label>
                      <Form.Control defaultValue={user?.project ?? null} readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Student Status</Form.Label>
                      <Form.Control defaultValue={user?.status ?? null} readOnly />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>CGPA</Form.Label>
                      <Form.Control defaultValue={user?.cgpa ?? null} readOnly />
                    </Form.Group>
                  </Col>

                </Row>
              </Tab>

            </Tabs>
          </Card>
        </Col>

      </Row>
    </div>
  );
};

export default Profile;